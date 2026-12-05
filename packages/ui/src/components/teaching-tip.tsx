"use client";

import { Popover as Primitive } from "@base-ui/react/popover";
import type { ReactNode } from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";
import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

export type TeachingTipProps = Primitive.Root.Props & {
  lightDismiss?: boolean;
};

//! TODO: Show a real onboarding example automatically beside a feature on first visit,
//! with dismissal remembered after Got it or X, instead of opening from a demo button.
/** An anchored, non-modal teaching surface. Escape and explicit close always dismiss. */
export function TeachingTip({
  lightDismiss = false,
  onOpenChange,
  ...props
}: TeachingTipProps) {
  return (
    <Primitive.Root
      {...props}
      modal={false}
      onOpenChange={(open, details) => {
        if (
          !open &&
          !lightDismiss &&
          (details.reason === "outside-press" || details.reason === "focus-out")
        ) {
          details.cancel();
          return;
        }
        onOpenChange?.(open, details);
      }}
    />
  );
}

export const TeachingTipTrigger = Primitive.Trigger;
export const TeachingTipClose = Primitive.Close;

export type TeachingTipContentProps = Omit<
  Primitive.Popup.Props,
  "className" | "title"
> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  hero?: ReactNode;
  action?: ReactNode;
  closeText?: string;
  closeLabel?: string;
  showPointer?: boolean;
  side?: Primitive.Positioner.Props["side"];
  align?: Primitive.Positioner.Props["align"];
  sideOffset?: number;
  positionerProps?: Omit<Primitive.Positioner.Props, "children">;
  className?: string;
};

export function TeachingTipContent({
  title,
  description,
  icon,
  hero,
  action,
  closeText,
  closeLabel = "Close teaching tip",
  showPointer = true,
  side = "top",
  align = "center",
  sideOffset = 12,
  positionerProps,
  className,
  children,
  ...props
}: TeachingTipContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={16}
        className="z-50"
        {...positionerProps}
      >
        <Primitive.Popup
          {...props}
          ref={(element) => {
            if (!element) return;
            // Contract each axis to a 20px footprint before unmounting.
            const updateScale = () => {
              if (element.offsetWidth && element.offsetHeight) {
                element.style.setProperty(
                  "--teaching-tip-exit-scale",
                  `${20 / element.offsetWidth} ${20 / element.offsetHeight}`,
                );
              }
            };
            updateScale();
            const observer = new ResizeObserver(updateScale);
            observer.observe(element);
            return () => observer.disconnect();
          }}
          data-slot="teaching-tip-content"
          className={cn(
            "relative w-80 max-w-[calc(100vw-2rem)] rounded-lg border border-control-border-strong bg-popover text-popover-foreground elevation-32 outline-none transition-transform duration-300 ease-[cubic-bezier(0.1,0.9,0.2,1)] data-starting-style:scale-[0.01] data-ending-style:scale-(--teaching-tip-exit-scale) data-ending-style:duration-200 data-ending-style:ease-[cubic-bezier(0.7,0,1,0.5)]",
            className,
          )}
          style={(state) => ({
            transformOrigin: "var(--transform-origin)",
            ...(typeof props.style === "function"
              ? props.style(state)
              : props.style),
          })}
        >
          {showPointer && (
            <Primitive.Arrow
              aria-hidden="true"
              data-slot="teaching-tip-pointer"
              className={(state) =>
                clsxLite(
                  "absolute size-3 rotate-45 border-control-border-strong bg-popover",
                  state.side === "top" && "-bottom-1.5 border-r border-b",
                  state.side === "bottom" && "-top-1.5 border-t border-l",
                  state.side === "left" && "-right-1.5 border-t border-r",
                  state.side === "right" && "-left-1.5 border-b border-l",
                  state.uncentered && "hidden",
                )
              }
            />
          )}
          <div className="relative overflow-hidden rounded-[inherit] bg-popover">
            {hero && <div data-slot="teaching-tip-hero">{hero}</div>}
            <div className="relative p-3">
              <div className="flex items-start gap-3">
                {icon && (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 shrink-0 items-center self-center"
                  >
                    {icon}
                  </span>
                )}
                <div
                  className={clsxLite("min-w-0 flex-1", !closeText && "pr-6")}
                >
                  <Primitive.Title className="text-sm leading-5 font-semibold break-words">
                    {title}
                  </Primitive.Title>
                  {description && (
                    <Primitive.Description className="text-sm leading-5 break-words">
                      {description}
                    </Primitive.Description>
                  )}
                </div>
                {!closeText && (
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Primitive.Close
                          render={<Button variant="subtle" size="icon" />}
                        />
                      }
                      aria-label={closeLabel}
                      className="absolute top-1 right-1 size-7 p-0"
                    >
                      <SegoeIcon icon="Cancel" size={12} />
                    </TooltipTrigger>
                    <TooltipContent>Close</TooltipContent>
                  </Tooltip>
                )}
              </div>
              {children && (
                <div className="mt-3 text-sm leading-5">{children}</div>
              )}
              {(action || closeText) && (
                <div
                  className={clsxLite(
                    "mt-3 grid gap-2",
                    action && closeText ? "grid-cols-2" : "grid-cols-1",
                  )}
                >
                  {action && <div className="grid min-w-0">{action}</div>}
                  {closeText && (
                    <Primitive.Close render={<Button />}>
                      {closeText}
                    </Primitive.Close>
                  )}
                </div>
              )}
            </div>
          </div>
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}
