"use client";
import { Accordion as NavigationAccordion } from "@base-ui/react/accordion";
import { ChevronDown } from "@ofluent/ui/icons";
import { clsxLite, orUndefined } from "@ofluent/ui/lib/utils";
import { ScrollArea } from "@ofluent/ui/scroll-area";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { componentIdByValue, extraComponents, pageHref } from "./catalog";
import reference from "./reference-data.json";
import { SidebarSearch } from "./sidebar-search";
import { GalleryTitleBar as TitleBar } from "./title-bar";

type NavItem = {
  label: string;
  value: string;
  disabled?: boolean;
  nodes?: NavItem[];
};
type IconName = React.ComponentProps<typeof SegoeIcon>["icon"];
const navigationIds = new Set(
  reference.navigation.flatMap((entry) =>
    typeof entry === "string"
      ? []
      : (entry.nodes ?? [entry]).map(
          (item) => componentIdByValue[item.value] ?? item.value,
        ),
  ),
);
const navLinkClassName =
  "nav-link aria-[current=page]:hover:bg-foreground/4 aria-[current=page]:bg-foreground/6 aria-[current=page]:active:bg-foreground/6 relative flex min-h-9 w-full items-center gap-3.5 rounded-sm px-3 py-2 text-sm outline-none hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring focus-visible:-outline-offset-2 active:bg-foreground/4 active:text-foreground/80 aria-disabled:opacity-40";

const icons: Record<string, IconName> = {
  home: "Home",
  introduction: "Library",
  installation: "Package",
  theming: "Personalize",
  all: "ViewAll",
  iconography: "Font",
  elevation: "MapLayers",
  "basic-input": "CheckboxComposite",
  collections: "List",
  "date-and-time": "Calendar",
  "dialogs-and-flyouts": "Message",
  navigation: "GlobalNavigationButton",
  text: "Font",
  "menus-and-toolbars": "ButtonMenu",
  "status-and-info": "Info",
};

function NavigationLink({
  item,
  active,
  nested = false,
  onNavigate,
}: {
  item: NavItem;
  active: string;
  nested?: boolean;
  onNavigate: () => void;
}) {
  const id = componentIdByValue[item.value] ?? item.value;
  const disabled = item.disabled;
  const content = (
    <>
      {!nested && (
        <SegoeIcon
          icon={icons[item.value] ?? "Folder"}
          className="w-6 text-[17px]"
        />
      )}
      <span>{item.label}</span>
    </>
  );
  if (disabled)
    return (
      <span
        className={clsxLite(
          navLinkClassName,
          "ofluent-indicator",
          nested && "pl-11",
        )}
        data-nested={orUndefined(nested)}
        aria-disabled="true"
      >
        {content}
      </span>
    );
  return (
    <Link
      href={pageHref(id)}
      onClick={onNavigate}
      className={clsxLite(
        navLinkClassName,
        "ofluent-indicator",
        nested && "pl-11",
      )}
      data-nested={orUndefined(nested)}
      aria-current={active === id ? "page" : undefined}
    >
      {content}
    </Link>
  );
}

export function GalleryShell({ children }: { children: ReactNode }) {
  const page = useSelectedLayoutSegment() ?? "home";
  const [open, setOpen] = useState(false);
  const [desktopHidden, setDesktopHidden] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(
        sessionStorage.getItem("ofluent-expanded-groups") ?? "[]",
      );
      if (Array.isArray(stored))
        setExpandedGroups(
          stored.filter((value): value is string => typeof value === "string"),
        );
    } catch {
      /* Navigation remains usable without session storage. */
    }
  }, []);
  const close = () => setOpen(false);
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <a
        href="#main"
        className="sr-only z-50 rounded bg-primary p-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <TitleBar
        onMenuClick={() => {
          setOpen(!open);
          setDesktopHidden(!desktopHidden);
        }}
      />
      <div className="flex min-h-0 flex-1">
        <aside
          className={clsxLite(
            "flex w-[328px] shrink-0 flex-col px-1 pb-1 max-lg:w-[260px] max-md:fixed max-md:top-12 max-md:bottom-0 max-md:left-0 max-md:z-30 max-md:w-[min(85vw,328px)] max-md:border-r max-md:bg-background max-md:data-[open=false]:hidden",
            desktopHidden && "md:hidden",
          )}
          data-open={open}
        >
          <div className="relative mx-3 mb-2">
            <SidebarSearch
              onNavigate={close}
              onRequestFocus={() => {
                setDesktopHidden(false);
                setOpen(true);
              }}
            />
          </div>
          <ScrollArea className="min-h-0 flex-1 pr-0.5 -mr-0.5">
            <nav aria-label="Gallery navigation" className="space-y-1 py-1.5">
              <NavigationAccordion.Root
                className="space-y-1"
                multiple
                value={expandedGroups}
                onValueChange={(value) => {
                  setExpandedGroups(value);
                  try {
                    sessionStorage.setItem(
                      "ofluent-expanded-groups",
                      JSON.stringify(value),
                    );
                  } catch {
                    /* In-memory navigation is still available. */
                  }
                }}
              >
                {reference.navigation.map((entry, index) => {
                  if (typeof entry === "string")
                    return (
                      <p
                        key={entry}
                        className="px-3 pt-5 pb-2 text-sm font-medium"
                      >
                        {entry}
                      </p>
                    );
                  const item = entry as NavItem;
                  return item.nodes ? (
                    <NavigationAccordion.Item
                      key={item.value}
                      value={item.value}
                    >
                      <NavigationAccordion.Header>
                        <NavigationAccordion.Trigger
                          className={clsxLite(
                            navLinkClassName,
                            "group cursor-default",
                          )}
                          data-child-selected={orUndefined(
                            item.nodes.some(
                              (child) =>
                                (componentIdByValue[child.value] ??
                                  child.value) === page,
                            ),
                          )}
                        >
                          <SegoeIcon
                            icon={icons[item.value] ?? "Folder"}
                            className="w-6 text-[17px]"
                          />
                          <span>{item.label}</span>
                          <ChevronDown
                            size={12}
                            className="ml-auto transition-transform duration-200 group-data-panel-open:rotate-180"
                          />
                        </NavigationAccordion.Trigger>
                      </NavigationAccordion.Header>
                      <NavigationAccordion.Panel className="fluent-accordion-panel h-[var(--accordion-panel-height)] overflow-hidden data-starting-style:h-0 data-ending-style:h-0">
                        <div className="fluent-accordion-content space-y-1 py-1">
                          {item.nodes.map((child) => (
                            <NavigationLink
                              key={child.value}
                              item={child}
                              active={page}
                              nested
                              onNavigate={close}
                            />
                          ))}
                        </div>
                      </NavigationAccordion.Panel>
                    </NavigationAccordion.Item>
                  ) : (
                    <NavigationLink
                      key={item.value ?? index}
                      item={item}
                      active={page}
                      onNavigate={close}
                    />
                  );
                })}
              </NavigationAccordion.Root>
              <NavigationLink
                item={{ label: "Elevation", value: "elevation" }}
                active={page}
                onNavigate={close}
              />
              <p className="px-3 pt-5 pb-2 text-sm font-medium">
                More controls
              </p>
              <NavigationLink
                item={{ label: "Iconography", value: "iconography" }}
                active={page}
                onNavigate={close}
              />
              {extraComponents
                .filter((item) => !navigationIds.has(item.id))
                .map((item) => (
                  <NavigationLink
                    key={item.id}
                    item={{ label: item.title, value: item.id }}
                    active={page}
                    onNavigate={close}
                  />
                ))}
            </nav>
          </ScrollArea>
          <div className="mt-2 border-t pt-3">
            <Link
              href="/demo/settings"
              onClick={close}
              className={clsxLite(navLinkClassName, "ofluent-indicator")}
              aria-current={page === "settings" ? "page" : undefined}
            >
              <SegoeIcon icon="Setting" className="w-6 text-[17px]" />
              Settings
            </Link>
          </div>
        </aside>
        {open && (
          <button
            type="button"
            aria-label="Close navigation"
            className="fixed inset-0 top-12 z-20 bg-black/25 md:hidden"
            onClick={close}
          />
        )}
        <main
          id="main"
          tabIndex={-1}
          className="min-h-0 min-w-0 flex-1 overflow-hidden rounded-tl-lg border border-r-0 border-b-0 border-scheme/25 bg-card max-md:rounded-none"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
