"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const buttonVariants = cva(
  "fluent-button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm transition-all outline-none focus-visible:ring-2 focus-visible:ring-opposite disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-primary-foreground/5 border-b-primary-foreground/10 bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active active:border-b-primary-foreground/5",
        secondary:
          "border border-border/20 border-t-border/60 bg-foreground/6 text-foreground hover:bg-foreground/8 active:bg-foreground/3",
        primary:
          "border border-primary-foreground/5 border-b-primary-foreground/10 bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active active:border-b-primary-foreground/5",
        //! remove suble, keep just ghost
        subtle:
          "border border-transparent bg-transparent text-foreground hover:bg-foreground/6 active:bg-foreground/4",
        ghost:
          "border border-transparent aria-expanded:bg-foreground/6 bg-transparent text-foreground hover:bg-foreground/6 active:bg-foreground/4 aria-selected:bg-foreground/6 aria-selected:hover:bg-foreground/4 aria-selected:active:bg-foreground/6",
        link: "border border-transparent bg-transparent text-primary hover:underline underline-offset-4 active:text-primary-active",
        hyperlink:
          "border border-transparent hover:bg-foreground/6 active:bg-foreground/4 dark:text-[#99ebff] dark:active:text-[#4cc2ff]",
        outline:
          "border bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        shine:
          "border border-border/50 bg-linear-to-b from-primary/85 to-primary text-primary-foreground shadow-md shadow-border/20 inset-shadow-2xs inset-shadow-white/25 transition-[filter] duration-200 hover:brightness-110 active:brightness-95 dark:from-primary/75 dark:bg-linear-to-t dark:border-0",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
      },
      size: {
        sm: "h-8 gap-1.5 px-3",
        default: "px-3 pt-[5px] pb-[6px]",
        lg: "h-10 gap-2.5 px-6",
        icon: "px-2 py-1.5",
      },
      extraVariants: {
        default: "",
        pill: "rounded-full border-none",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export type ButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string };

export function Button({
  className,
  variant,
  size,
  extraVariants,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      {...props}
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size, extraVariants }),
        className,
      )}
    />
  );
}
