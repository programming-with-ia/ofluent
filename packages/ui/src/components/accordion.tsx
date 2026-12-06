"use client";
import { Accordion as Primitive } from "@base-ui/react/accordion";
import { ChevronDown } from "../icons";
import { cn } from "../lib/utils";
export function Accordion(props: Primitive.Root.Props) {
  return <Primitive.Root multiple {...props} />;
}
export function AccordionItem({
  className,
  ...props
}: Omit<Primitive.Item.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Item
      {...props}
      className={cn(
        "flex h-fit flex-col overflow-hidden rounded-lg border border-scheme/15",
        className,
      )}
    />
  );
}
export function AccordionTrigger({
  children,
  className,
  ...props
}: Omit<Primitive.Trigger.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Header>
      <Primitive.Trigger
        {...props}
        className={cn(
          "fluent-expander-trigger group flex h-fit w-full items-center justify-between bg-foreground/5 p-2 pl-4 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none",
          className,
        )}
      >
        <span className="-mt-0.5 inline-flex items-center gap-2 text-sm opacity-90">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="fluent-expander-chevron inline-flex size-8 items-center justify-center rounded-sm p-2 group-hover:bg-foreground/7 group-active:bg-foreground/5 group-disabled:opacity-0"
        >
          <ChevronDown size={12} />
        </span>
      </Primitive.Trigger>
    </Primitive.Header>
  );
}
export function AccordionContent({
  className,
  children,
  ...props
}: Omit<Primitive.Panel.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Panel
      {...props}
      className="fluent-accordion-panel overflow-hidden data-starting-style:h-0! data-ending-style:h-0! border-t border-scheme/15 bg-foreground/3 text-sm"
      style={(state) => ({
        height: "var(--accordion-panel-height)",
        ...(typeof props.style === "function"
          ? props.style(state)
          : props.style),
      })}
    >
      <div className={cn("fluent-accordion-content p-4", className)}>
        {children}
      </div>
    </Primitive.Panel>
  );
}
