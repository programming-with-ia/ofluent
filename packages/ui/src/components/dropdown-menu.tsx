"use client";
import { Menu } from "@base-ui/react/menu";
import type { ComponentProps, CSSProperties } from "react";
import { ChevronRight } from "../icons";
import {
  dropdownMenuItemBaseClassNames,
  dropdownMenuPopupBaseClassNames,
} from "../lib/component-class-names";
import { clsxLite, cn } from "../lib/utils";

const dropdownMenuSideOffset = 4;
const dropdownMenuClipStyle = {
  "--popup-side-offset": `${dropdownMenuSideOffset}px`,
} as CSSProperties;

const dropdownMenuItemClassNames = clsxLite(
  dropdownMenuItemBaseClassNames,
  "px-2.5 pl-3",
);

export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;
export const DropdownMenuGroup = Menu.Group;
export const DropdownMenuLabel = Menu.GroupLabel;
export const DropdownMenuSub = Menu.SubmenuRoot;
export function DropdownMenuSeparator() {
  return <Menu.Separator className="my-1 border-t" />;
}
export function DropdownMenuShortcut(props: ComponentProps<"span">) {
  return (
    <span className="ml-auto pl-5 text-xs text-muted-foreground" {...props} />
  );
}
export function DropdownMenuSubTrigger({
  children,
  ...props
}: Menu.SubmenuTrigger.Props) {
  return (
    <Menu.SubmenuTrigger {...props} className={dropdownMenuItemClassNames}>
      {children}
      <ChevronRight size={12} className="ml-auto" />
    </Menu.SubmenuTrigger>
  );
}
export function DropdownMenuSubContent(props: Menu.Popup.Props) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        side="right"
        align="start"
        sideOffset={dropdownMenuSideOffset}
        className="z-50"
      >
        <div className="reference-popup-clip" style={dropdownMenuClipStyle}>
          <Menu.Popup
            {...props}
            data-submenu
            className={({ side }) =>
              clsxLite(
                dropdownMenuPopupBaseClassNames,
                "fluent-popup duration-150 ease-in-out elevation-32 reference-menu-popup reference-popup-slide min-w-40",
                side === "bottom" && "translate-y-1",
                side === "top" && "-translate-y-1",
                side === "left" && "-translate-x-1",
                side === "right" && "translate-x-1",
              )
            }
            style={(state) => ({
              transformOrigin: "var(--transform-origin)",
              transitionProperty: "opacity, transform",
              maxHeight: "var(--available-height)",
              ...(typeof props.style === "function"
                ? props.style(state)
                : props.style),
            })}
          />
        </div>
      </Menu.Positioner>
    </Menu.Portal>
  );
}
export function DropdownMenuContent({
  className,
  align = "start",
  ...props
}: Omit<Menu.Popup.Props, "className"> & {
  className?: string;
  align?: Menu.Positioner.Props["align"];
}) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        sideOffset={dropdownMenuSideOffset}
        align={align}
        className="z-50"
      >
        <div className="reference-popup-clip" style={dropdownMenuClipStyle}>
          <Menu.Popup
            {...props}
            className={({ side }) =>
              cn(
                dropdownMenuPopupBaseClassNames,
                "fluent-popup duration-150 ease-in-out elevation-32 reference-menu-popup reference-popup-slide",
                side === "bottom" && "translate-y-1",
                side === "top" && "-translate-y-1",
                side === "left" && "-translate-x-1",
                side === "right" && "translate-x-1",
                className,
              )
            }
            style={(state) => ({
              transformOrigin: "var(--transform-origin)",
              transitionProperty: "opacity, transform",
              maxHeight: "var(--available-height)",
              ...(typeof props.style === "function"
                ? props.style(state)
                : props.style),
            })}
          />
        </div>
      </Menu.Positioner>
    </Menu.Portal>
  );
}
export function DropdownMenuItem({
  className,
  ...props
}: Omit<Menu.Item.Props, "className"> & { className?: string }) {
  return (
    <Menu.Item
      {...props}
      className={cn(dropdownMenuItemClassNames, className)}
    />
  );
}
