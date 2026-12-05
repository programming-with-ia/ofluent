"use client";
import { Dialog as Primitive } from "@base-ui/react/dialog";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;
export const DialogPortal = Primitive.Portal;
export function DialogOverlay({
  className,
  ...props
}: Omit<Primitive.Backdrop.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Backdrop
      {...props}
      data-slot="dialog-overlay"
      className={cn(
        "opacity-100 transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 fixed inset-0 z-50 bg-black/40",
        className,
      )}
    />
  );
}
export function DialogTitleBar({
  icon,
  title,
  closable = true,
  className,
  ...props
}: {
  icon?: ReactNode;
  title: ReactNode;
  closable?: boolean;
} & Omit<ComponentProps<"div">, "title">) {
  return (
    <div
      {...props}
      data-slot="dialog-titlebar"
      className={cn("flex items-center justify-between bg-card", className)}
    >
      <div className="inline-flex gap-2 px-4 py-0.5 text-sm text-foreground/90">
        {icon}
        <span className="inline-flex pb-1">{title}</span>
      </div>
      {closable && (
        <Primitive.Close
          aria-label="Close dialog"
          className="w-12 self-stretch px-4 hover:bg-destructive"
        >
          <SegoeIcon
            icon="ChromeClose"
            className="pointer-events-none text-[10px]"
          />
        </Primitive.Close>
      )}
    </div>
  );
}
export function DialogContent({
  className,
  ...props
}: Omit<Primitive.Popup.Props, "className"> & { className?: string }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <Primitive.Popup
        {...props}
        data-slot="dialog-content"
        className={cn(
          "fluent-dialog opacity-100 data-starting-style:opacity-0 data-ending-style:opacity-0 fixed top-1/2 left-1/2 z-50 grid max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border bg-accent elevation-128 outline-none",
          className,
        )}
      />
    </DialogPortal>
  );
}
export function DialogTitle({
  className,
  ...props
}: Omit<Primitive.Title.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Title
      {...props}
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
    />
  );
}
export function DialogDescription({
  className,
  ...props
}: Omit<Primitive.Description.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Description
      {...props}
      data-slot="dialog-description"
      className={cn("text-sm text-foreground/80", className)}
    />
  );
}
export function DialogBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div {...props} data-slot="dialog-body" className={cn("p-6", className)} />
  );
}
export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="dialog-header"
      className={cn("flex flex-col gap-3 text-center sm:text-left", className)}
    />
  );
}
export function DialogFooter({
  className,
  stretch = true,
  ...props
}: ComponentProps<"div"> & { stretch?: boolean }) {
  return (
    <div
      {...props}
      data-slot="dialog-footer"
      className={cn(
        "flex flex-wrap justify-end gap-2 border-t border-scheme/15 bg-background",
        stretch ? "*:flex-1 p-6" : "px-6 py-4",
        className,
      )}
    />
  );
}
