"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "../lib/utils";

export function Switch({
  className,
  ...props
}: Omit<SwitchPrimitive.Root.Props, "className"> & { className?: string }) {
  return (
    <SwitchPrimitive.Root
      {...props}
      data-slot="switch"
      className={cn(
        "fluent-switch group/btn relative inline-flex w-10 shrink-0 items-center rounded-full border border-foreground/50 bg-transparent shadow-xs outline-none transition-all data-checked:border-transparent data-checked:bg-primary focus-visible:ring-[3px] data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
    >
      <SwitchPrimitive.Thumb className="pointer-events-none m-[3px] block size-3 rounded-full bg-foreground/80 ring-0 transition-all data-checked:translate-x-5 data-checked:bg-primary-foreground group-hover/btn:scale-120 group-active/btn:scale-120 group-active/btn:w-3.5 group-active/btn:data-checked:translate-x-4.5" />
    </SwitchPrimitive.Root>
  );
}
