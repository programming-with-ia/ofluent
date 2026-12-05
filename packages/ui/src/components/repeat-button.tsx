"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useCallback } from "react";
import {
  type RepeatButtonOptions,
  useRepeatButton,
} from "../lib/use-repeat-button";
import { Button, type ButtonProps } from "./button";

export type RepeatButtonProps = ButtonProps & RepeatButtonOptions;

export function RepeatButton({
  onRepeat,
  delay,
  interval,
  disabled = false,
  ref,
  ...props
}: RepeatButtonProps) {
  const { ref: elementRef, ...handlers } = useRepeatButton({
    onRepeat,
    delay,
    interval,
    disabled,
  });
  const mergedRef = useCallback(
    (element: HTMLButtonElement | null) => {
      elementRef.current = element;
      if (typeof ref === "function") {
        const cleanup = ref(element);
        return () => {
          elementRef.current = null;
          if (cleanup) cleanup();
          else ref(null);
        };
      }
      if (ref) ref.current = element;
      return () => {
        elementRef.current = null;
        if (ref) ref.current = null;
      };
    },
    [elementRef, ref],
  );
  return (
    <Button
      {...mergeProps(handlers, props)}
      ref={mergedRef}
      disabled={disabled}
    />
  );
}
