/**
 * Manages single, multiple, and range selection of indices.
 *
 * Attributes:
 *   selectedIndices (Set<number>): A set of currently selected integer indices.
 *   anchorIndex (number | null): The index that serves as an anchor for range selections (shift-clicks).
 *                                It's typically set by the last non-shift click or Ctrl-click.
 *   leadIndex (number | null): The index that was last clicked or extended to, effectively the "active"
 *                              end of a selection range when using shift. Also known as the "current item"
 *                              in some selection models.
 */

type Emittor<T> = {
  connect: (listener: (value: T) => void) => void;
  disconnect: (listener: (value: T) => void) => void;
  run: (value: T) => void;
};
function createEmittor<T>(_initial: T): Emittor<T> {
  const listeners = new Set<(value: T) => void>();
  return {
    connect: (listener) => {
      listeners.add(listener);
    },
    disconnect: (listener) => {
      listeners.delete(listener);
    },
    run: (value) => {
      for (const listener of listeners) listener(value);
    },
  };
}

function wrapWithSelectionChange<T extends SelectionModel, K extends keyof T>(
  instance: T & {
    getSelectedIndexes(): number[];
    onSelectionChange: {
      run(ctx: { current: number[]; prev: number[]; model: T }): void;
    };
  },
  methodName: K,
) {
  const original = instance[methodName];

  if (typeof original !== "function") return;

  instance[methodName] = ((...args: unknown[]) => {
    const prev = instance.getSelectedIndexes();
    const result = original.apply(instance, args);
    const current = instance.getSelectedIndexes();

    instance.onSelectionChange.run({
      prev,
      current,
      model: instance,
    });

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return result;
  }) as T[K];
}

export class SelectionModel {
  private selectedIndices: Set<number>;
  private anchorIndex: number | null;
  private leadIndex: number | null;
  public onSelectionChange: Emittor<{
    prev: number[];
    current: number[];
    model: SelectionModel;
  }>;

  constructor() {
    /** Initializes an empty selection model. */
    this.selectedIndices = new Set();
    this.anchorIndex = null;
    this.leadIndex = null;
    this.onSelectionChange = createEmittor<{
      prev: number[];
      current: number[];
      model: SelectionModel;
    }>({ prev: [], current: [], model: this });

    wrapWithSelectionChange(this, "select");
    wrapWithSelectionChange(this, "selectRange");
    wrapWithSelectionChange(this, "clear");
  }

  get currentIndex(): number | null {
    return this.anchorIndex;
  }

  get cursorIndex(): number | null {
    return this.leadIndex;
  }

  //   set currentIndex(index: number | null) {
  //     /**
  //      * Sets the current index, updating both anchor and lead.
  //      * If null is passed, selection is cleared.
  //      */
  //     if (index === null) {
  //       this.clear();
  //     } else {
  //       this.selectedIndices.clear();
  //       this.selectedIndices.add(index);
  //       this.anchorIndex = index;
  //       this.leadIndex = index;
  //     }
  //   }

  getCurrentIndex(): number | null {
    return this.currentIndex;
  }

  clear(): void {
    /** Clears the entire selection. */
    this.selectedIndices.clear();
    this.anchorIndex = null;
    this.leadIndex = null;
  }

  getSelectedIndexes(): number[] {
    /**
     * Returns a sorted list of currently selected indices.
     */
    return Array.from(this.selectedIndices).sort((a, b) => a - b);
  }

  select(index: number, isShift = false, isCtrl = false): void {
    /**
     * Modifies the selection based on the clicked index and modifier keys.
     *
     * Args:
     *   index (number): The index that was clicked.
     *   isShift (boolean): True if the Shift key was held during the click, False otherwise.
     *   isCtrl (boolean): True if the Control key (or Command key on macOS) was held, False otherwise.
     */

    if (isShift) {
      if (this.anchorIndex === null) {
        // No anchor exists, treat as a simple click selecting only the current item.
        // This establishes an anchor and lead.
        this.selectedIndices.clear();
        this.selectedIndices.add(index);
        this.anchorIndex = index;
        this.leadIndex = index;
      } else {
        // Shift selection from anchorIndex to the new 'index'.
        // Items previously selected via a different anchor/ctrl-block are preserved.
        // Items that were part of the previous range defined by (anchorIndex, this.leadIndex)
        // are effectively replaced by the new range (anchorIndex, index).

        const itemsToPreserve = new Set<number>();
        if (this.leadIndex !== null) {
          const oldRangeStart = Math.min(this.anchorIndex, this.leadIndex);
          const oldRangeEnd = Math.max(this.anchorIndex, this.leadIndex);
          for (const i of this.selectedIndices) {
            if (i < oldRangeStart || i > oldRangeEnd) {
              itemsToPreserve.add(i);
            }
          }
        }

        const newRangeStart = Math.min(this.anchorIndex, index);
        const newRangeEnd = Math.max(this.anchorIndex, index);
        const currentBlockSelection = new Set<number>();
        for (let i = newRangeStart; i <= newRangeEnd; i++) {
          currentBlockSelection.add(i);
        }

        this.selectedIndices = new Set([
          ...itemsToPreserve,
          ...currentBlockSelection,
        ]);
        this.leadIndex = index;
      }
    } else if (isCtrl) {
      // Ctrl-click toggles the selection state of the clicked item.
      // It also establishes a new anchor and lead at the clicked item.
      if (this.selectedIndices.has(index)) {
        this.selectedIndices.delete(index);
      } else {
        this.selectedIndices.add(index);
      }
      this.anchorIndex = index;
      this.leadIndex = index;
    } else {
      // Simple click (no Shift, no Ctrl).
      // Clears previous selection and selects only the clicked item.
      // Sets a new anchor and lead.
      this.selectedIndices.clear();
      this.selectedIndices.add(index);
      this.anchorIndex = index;
      this.leadIndex = index;
    }
  }

  // @notifySelectionChange
  selectRange(startIndex: number, endIndex: number, mode: "merge" | "replace") {
    const range = new Set<number>();
    const [from, to] =
      startIndex <= endIndex ? [startIndex, endIndex] : [endIndex, startIndex];

    for (let i = from; i <= to; i++) {
      range.add(i);
    }

    if (mode === "replace") {
      this.selectedIndices = range;
    } else {
      for (const i of range) {
        this.selectedIndices.add(i);
      }
    }
  }
}

// const m = new SelectionModel();

// m.select(0);
// console.log(m.getSelectedIndexes()); // [0]

// m.select(4);
// console.log(m.getSelectedIndexes()); // [4]

// m.select(0, false, true);
// console.log(m.getSelectedIndexes()); // [0, 4]

// m.select(4, false, true);
// console.log(m.getSelectedIndexes()); // [0]

// m.clear();
// console.log(m.getSelectedIndexes()); // []

// m.select(4);
// m.select(0, true);
// console.log(m.getSelectedIndexes()); // [0, 1, 2, 3, 4]

// m.select(6, true);
// console.log(m.getSelectedIndexes()); // [4, 5, 6]

// m.select(11, false, true);
// console.log(m.getSelectedIndexes()); // [4, 5, 6, 11]

// m.select(14, true);
// console.log(m.getSelectedIndexes()); // [4, 5, 6, 11, 12, 13, 14]

// m.select(8, true);
// console.log(m.getCurrentIndex());
// console.log(m.getSelectedIndexes()); // [4, 5, 6, 8, 9, 10, 11]
