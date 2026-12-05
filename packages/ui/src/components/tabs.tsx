"use client";
import { Tabs as Primitive } from "@base-ui/react/tabs";
import {
  type ComponentPropsWithRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from "react";
import { clsxLite, cn } from "../lib/utils";

function PivotIndicator({
  ref,
  position,
  animated,
  ...props
}: ComponentPropsWithRef<"span"> & {
  position: number | null;
  animated: boolean;
}) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const previousPosition = useRef<number | null>(null);

  useImperativeHandle(ref, () => elementRef.current as HTMLSpanElement, []);

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const previous = previousPosition.current;
    previousPosition.current = position;
    const currentStyle = getComputedStyle(element);
    // Continue from the visible position when selection interrupts an animation.
    const from = animationRef.current
      ? Number.parseFloat(currentStyle.translate)
      : previous;
    const fromWidth = Number.parseFloat(currentStyle.width);
    animationRef.current?.cancel();
    animationRef.current = null;
    const width = Number.parseFloat(getComputedStyle(element).width);

    if (
      !animated ||
      position === null ||
      from === null ||
      !Number.isFinite(from) ||
      (from === position && fromWidth === width)
    ) {
      return;
    }

    const middleLeft = Math.min(from, position);
    const middleWidth =
      Math.max(from + fromWidth, position + width) - middleLeft;
    // Stretch for 200ms, then settle for 400ms.
    const animation = element.animate(
      [
        {
          translate: `${from}px`,
          width: `${fromWidth}px`,
          offset: 0,
          easing: "cubic-bezier(0.9, 0.1, 1, 0.2)",
        },
        {
          translate: `${middleLeft}px`,
          width: `${middleWidth}px`,
          offset: 1 / 3,
          easing: "cubic-bezier(0.1, 0.9, 0.2, 1)",
        },
        { translate: `${position}px`, width: `${width}px`, offset: 1 },
      ],
      { duration: 600 },
    );
    animationRef.current = animation;
    animation.onfinish = () => {
      if (animationRef.current === animation) animationRef.current = null;
    };
  }, [position, animated]);

  useLayoutEffect(() => {
    const stop = () => {
      animationRef.current?.cancel();
      animationRef.current = null;
    };
    return stop;
  }, []);

  return <span {...props} ref={elementRef} />;
}
export function Tabs({
  className,
  ...props
}: Omit<Primitive.Root.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Root
      {...props}
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
    />
  );
}
export function TabsContent({
  className,
  ...props
}: Omit<Primitive.Panel.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Panel
      {...props}
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
    />
  );
}
function PivotTabList({
  className,
  animated = true,
  children,
  ...props
}: Omit<Primitive.List.Props, "className"> & {
  className?: string;
  /** Animate the pivot indicator. Defaults to true. */
  animated?: boolean;
}) {
  return (
    <Primitive.List
      {...props}
      data-slot="tabs-list"
      className={cn("relative inline-flex h-fit items-center gap-4", className)}
    >
      {children}
      <Primitive.Indicator
        data-slot="tabs-indicator"
        style={{
          translate:
            "calc(var(--active-tab-left) + var(--active-tab-width) / 2 - 10px)",
        }}
        className="pointer-events-none absolute bottom-0 left-0 h-1 w-5 rounded-full bg-primary transition-none"
        render={(indicatorProps, state) => (
          <PivotIndicator
            {...indicatorProps}
            animated={animated}
            position={
              state.activeTabPosition && state.activeTabSize
                ? state.activeTabPosition.left +
                  state.activeTabSize.width / 2 -
                  10
                : null
            }
          />
        )}
      />
    </Primitive.List>
  );
}
function PivotTabsTrigger({
  className,
  ...props
}: Omit<Primitive.Tab.Props, "className"> & {
  className?: string;
}) {
  return (
    <Primitive.Tab
      {...props}
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-md py-1 text-sm font-medium whitespace-nowrap text-muted-foreground hover:text-foreground/80 data-active:text-foreground data-active:active:text-foreground/80 disabled:pointer-events-none disabled:opacity-50",
        "pb-2",
        className,
      )}
    />
  );
}

export const Pivot = {
  TabsList: PivotTabList,
  TabsTrigger: PivotTabsTrigger,
};

const listClasses =
  "relative isolate inline-flex w-fit items-center rounded-md border p-px border-opposite/8 bg-scheme/10";
const triggerClasses =
  "relative inline-flex min-h-8 grow shrink-0 basis-auto cursor-pointer items-center justify-center gap-2 rounded-sm border-0 bg-transparent px-3 py-1.5 text-sm whitespace-nowrap text-foreground hover:not-data-active:bg-foreground/4 active:not-data-active:bg-foreground/2 outline-none focus-visible:ring-2 focus-visible:ring-opposite focus-visible:ring-inset data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:opacity-50";
const indicatorClasses =
  "pointer-events-none absolute top-0 left-0 -z-10 transition-[translate,width,height] duration-[333ms] ease-[cubic-bezier(0.55,0.55,0,1)]";

type ListProps = Omit<Primitive.List.Props, "className"> & {
  className?: string;
};
type TriggerProps = Omit<Primitive.Tab.Props, "className"> & {
  className?: string;
};

export function TabsList({ className, children, ...props }: ListProps) {
  return (
    <Primitive.List
      {...props}
      data-slot="tabs-list"
      className={cn(listClasses, className)}
    >
      {children}
      <Primitive.Indicator
        data-slot="tabs-indicator"
        style={{
          height: "var(--active-tab-height)",
          width: "var(--active-tab-width)",
          translate: "var(--active-tab-left) var(--active-tab-top)",
        }}
        className={clsxLite(
          indicatorClasses,
          "rounded-sm border bg-control border-opposite/5 after:absolute after:bottom-0 after:left-[calc(50%-8px)] after:h-[3px] after:w-4 after:rounded-full after:bg-primary",
        )}
      />
    </Primitive.List>
  );
}

export function TabsTrigger({ className, ...props }: TriggerProps) {
  return (
    <Primitive.Tab
      {...props}
      data-slot="tabs-trigger"
      className={cn(triggerClasses, className)}
    />
  );
}

function ToggleTabsList({ className, children, ...props }: ListProps) {
  return (
    <Primitive.List
      {...props}
      data-slot="tabs-list"
      className={cn(listClasses, className)}
    >
      {children}
      <Primitive.Indicator
        data-slot="tabs-indicator"
        style={{
          height: "var(--active-tab-height)",
          width: "var(--active-tab-width)",
          translate: "var(--active-tab-left) var(--active-tab-top)",
        }}
        className={clsxLite(indicatorClasses, "rounded-sm bg-primary")}
      />
    </Primitive.List>
  );
}

function ToggleTabsTrigger({ className, ...props }: TriggerProps) {
  return (
    <Primitive.Tab
      {...props}
      data-slot="tabs-trigger"
      className={cn(
        triggerClasses,
        "data-active:text-primary-foreground",
        className,
      )}
    />
  );
}

export const Segmented = { TabsList, TabsTrigger };
export const Toggle = {
  TabsList: ToggleTabsList,
  TabsTrigger: ToggleTabsTrigger,
};
