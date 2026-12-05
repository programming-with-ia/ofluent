import type { ComponentProps } from "react";
import icons from "./lib/segoe-icons";
import { cn } from "./lib/utils";

export type SegoeIconName = keyof typeof icons;
export type SegoeIconProps = ComponentProps<"span"> & {
  icon: SegoeIconName;
  size?: number;
};

export function SegoeIcon({
  icon,
  className,
  size,
  style,
  ...props
}: SegoeIconProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-icon={icon}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center font-normal not-italic leading-none",
        className,
      )}
      style={{
        fontFamily: '"Segoe Fluent Icons", sans-serif',
        ...(size === undefined
          ? {}
          : { fontSize: size, width: size, height: size }),
        ...style,
      }}
    >
      {icons[icon]}
    </span>
  );
}
