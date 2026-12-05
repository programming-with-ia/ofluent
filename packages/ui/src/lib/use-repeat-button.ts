"use client";

import { usePressAndHold } from "@base-ui/react/internals/usePressAndHold";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { useEffect, useRef } from "react";

export interface RepeatButtonOptions {
  disabled?: boolean;
  /** Runs once on press, then repeatedly while held. Return false to stop. */
  onRepeat: ((event: Event) => void) | ((event: Event) => boolean);
  /** Delay before repetition starts, in milliseconds. Defaults to 400. */
  delay?: number;
  /** Time between repetitions, in milliseconds. Defaults to 60. */
  interval?: number;
}

/** Keeps Base UI's internal pointer hook behind our own API. */
export function useRepeatButton({
  disabled = false,
  onRepeat,
  delay = 400,
  interval = 60,
  focusOnPress = true,
}: RepeatButtonOptions & {
  /** Scrollbar buttons preserve focus on their viewport. */
  focusOnPress?: boolean;
}) {
  const elementRef = useRef<HTMLElement | null>(null);
  const latest = useRef({ disabled, onRepeat });
  const cancelled = useRef(false);
  const key = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    latest.current = { disabled, onRepeat };
  }, [disabled, onRepeat]);

  function stopKeyboard() {
    clearTimeout(timer.current);
    key.current = null;
  }

  // Base UI owns pointer timers, touch intent detection, and click suppression.
  const { pointerHandlers, shouldSkipClick } = usePressAndHold({
    disabled,
    elementRef,
    startDelay: Math.max(0, delay),
    tickDelay: Math.max(1, interval),
    tick(event) {
      if (cancelled.current || latest.current.disabled || !event) return false;
      return latest.current.onRepeat(event) !== false;
    },
  });

  useEffect(() => {
    function cancel() {
      cancelled.current = true;
      clearTimeout(timer.current);
      key.current = null;
    }
    const win = elementRef.current?.ownerDocument.defaultView;
    const doc = elementRef.current?.ownerDocument;
    function visibilityChange() {
      if (doc?.hidden) cancel();
    }
    win?.addEventListener("blur", cancel);
    doc?.addEventListener("visibilitychange", visibilityChange);
    return () => {
      cancel();
      win?.removeEventListener("blur", cancel);
      doc?.removeEventListener("visibilitychange", visibilityChange);
    };
  }, []);

  useEffect(() => {
    if (disabled) {
      clearTimeout(timer.current);
      key.current = null;
    }
  }, [disabled]);

  return {
    ref: elementRef,
    ...pointerHandlers,
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (event.defaultPrevented || disabled || event.button !== 0) return;
      stopKeyboard();
      cancelled.current = false;
      // The NumberField hook prevents default pointer focus; a standalone button needs it.
      if (focusOnPress) event.currentTarget.focus({ preventScroll: true });
      pointerHandlers.onPointerDown(event);
    },
    onMouseEnter(event: MouseEvent<HTMLElement>) {
      if (!cancelled.current) pointerHandlers.onMouseEnter(event);
    },
    onPointerCancel(event: PointerEvent<HTMLElement>) {
      cancelled.current = true;
      pointerHandlers.onPointerUp(event);
      pointerHandlers.onMouseLeave(event);
    },
    onBlur() {
      cancelled.current = true;
      stopKeyboard();
    },
    onKeyDown(event: KeyboardEvent<HTMLElement>) {
      if (
        event.defaultPrevented ||
        disabled ||
        !["Enter", " "].includes(event.key)
      )
        return;
      event.preventDefault();
      if (event.repeat || key.current) return;
      key.current = event.key;
      const nativeEvent = event.nativeEvent;
      if (latest.current.onRepeat(nativeEvent) === false) return;
      function repeat() {
        if (!key.current || latest.current.disabled) return;
        if (latest.current.onRepeat(nativeEvent) === false) return;
        timer.current = setTimeout(repeat, Math.max(1, interval));
      }
      // Match Base UI: the delay starts the interval; its first tick follows one interval later.
      timer.current = setTimeout(
        repeat,
        Math.max(0, delay) + Math.max(1, interval),
      );
    },
    onKeyUp(event: KeyboardEvent<HTMLElement>) {
      if (!["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      if (key.current === event.key) stopKeyboard();
    },
    onClick(event: MouseEvent<HTMLElement>) {
      if (event.defaultPrevented || disabled) return;
      if (
        event.detail === 0 ||
        (!cancelled.current && !shouldSkipClick(event))
      ) {
        latest.current.onRepeat(event.nativeEvent);
      }
    },
  };
}
