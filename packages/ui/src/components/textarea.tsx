import type { ComponentProps } from "react";
import {
  lineEditInputClassNames,
  lineEditRootClassNames,
} from "../lib/component-class-names";
import { cn } from "../lib/utils";

export function Textarea({
  className,
  pClassName,
  ...props
}: ComponentProps<"textarea"> & { pClassName?: string }) {
  return (
    <div
      data-input-wrapper
      className={cn(
        lineEditRootClassNames,
        "h-auto min-h-24 items-stretch",
        pClassName,
      )}
    >
      <textarea
        {...props}
        className={cn(
          lineEditInputClassNames,
          "h-auto min-h-22 resize-y",
          className,
        )}
      />
    </div>
  );
}
