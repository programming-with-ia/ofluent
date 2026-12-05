"use client";
import { Combobox as Primitive } from "@base-ui/react/combobox";
import { ChevronDown } from "../icons";
import {
  dropdownMenuPopupBaseClassNames,
  lineEditActionClassNames,
  lineEditInputClassNames,
  lineEditRootClassNames,
  listItemBaseClassNames,
} from "../lib/component-class-names";
import { clsxLite, cn } from "../lib/utils";

export function EditableComboBox({
  items,
  className,
  "aria-label": label,
  placeholder = "Select or search…",
  ...props
}: Primitive.Root.Props<string> & {
  items: string[];
  className?: string;
  "aria-label": string;
  placeholder?: string;
}) {
  return (
    <Primitive.Root {...props} items={items}>
      <Primitive.InputGroup
        data-input-wrapper
        className={cn(
          lineEditRootClassNames,
          "data-[popup-side=bottom]:rounded-b-none", // data-[popup-side=top]:rounded-t-none
          "w-56",
          className,
        )}
      >
        <Primitive.Input
          aria-label={label}
          placeholder={placeholder}
          className={lineEditInputClassNames}
        />
        <div className="inline-flex items-center pr-1">
          <Primitive.Trigger
            aria-label="Show options"
            className={lineEditActionClassNames}
          >
            <ChevronDown size={12} />
          </Primitive.Trigger>
        </div>
      </Primitive.InputGroup>
      <Primitive.Portal>
        <Primitive.Positioner sideOffset={0} className="z-50">
          <div className="reference-popup-clip">
            <Primitive.Popup
              style={{
                transformOrigin: "var(--transform-origin)",
                transitionProperty: "opacity, transform",
                maxHeight: "var(--available-height)",
                minWidth: "calc(var(--anchor-width) + 2px)",
              }}
              className={({ side }) =>
                clsxLite(
                  dropdownMenuPopupBaseClassNames,
                  "fluent-popup duration-150 ease-in-out elevation-32 reference-popup-slide",
                  "data-[side=bottom]:rounded-t-none data-[side=top]:rounded-b-none",
                  side === "bottom" && "",
                  side === "top" && "translate-y-0.5",
                  side === "left" && "-translate-x-1",
                  side === "right" && "translate-x-1",
                )
              }
            >
              <Primitive.Empty className={"text-sm text-muted-foreground"}>
                <span className="flex min-h-8 items-center px-2.5 py-1.5">No results found.</span>
              </Primitive.Empty>
              <Primitive.List>
                {(item: string) => (
                  <Primitive.Item
                    key={item}
                    value={item}
                    className={clsxLite(
                      listItemBaseClassNames,
                      "flex min-h-8 items-center px-2.5 py-1.5",
                    )}
                  >
                    {item}
                  </Primitive.Item>
                )}
              </Primitive.List>
            </Primitive.Popup>
          </div>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
