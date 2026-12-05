"use client";
import { Toggle as Primitive } from "@base-ui/react/toggle";
import { cn } from "../lib/utils";
import { buttonVariants } from "./button";

export function Toggle({
  className,
  ...props
}: Omit<Primitive.Props, "className"> & { className?: string }) {
  return (
    <Primitive
      {...props}
      className={cn(
        buttonVariants({ variant: "secondary" }),
        "data-pressed:border-primary-foreground/5 data-pressed:border-b-primary-foreground/10 data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:hover:bg-primary-hover data-pressed:active:bg-primary-active",
        className,
      )}
    />
  );
}
