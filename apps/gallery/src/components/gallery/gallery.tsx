"use client";
import { Accordion as NavigationAccordion } from "@base-ui/react/accordion";
import { InfoCards } from "@ofluent/ui/card";
import { ChevronDown, Search } from "@ofluent/ui/icons";
import { InfoBar } from "@ofluent/ui/info-bar";
import { orUndefined } from "@ofluent/ui/lib/utils";
import { ClearBtn, InputButtonCNs, LineEdit } from "@ofluent/ui/line-edit";
import { ScrollArea } from "@ofluent/ui/scroll-area";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Appearance } from "./appearance";
import {
  catalog,
  componentIdByValue,
  extraComponents,
  pageHref,
} from "./catalog";
import { ComponentPage, DocsHeader } from "./component-page";
import { InstallationPrompt } from "./documentation-sections";
import { Elevation } from "./elevation";
import { GalleryHome } from "./home";
import { Iconography } from "./iconography";
import { installationPrompt } from "./installation-prompt";
import reference from "./reference-data.json";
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
        className={`${navLinkClassName} ofluent-indicator ${nested ? "pl-11" : ""}`}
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
      className={`${navLinkClassName} ofluent-indicator ${nested ? "pl-11" : ""}`}
      data-nested={orUndefined(nested)}
      aria-current={active === id ? "page" : undefined}
    >
      {content}
    </Link>
  );
}

export function Gallery({ page = "home" }: { page?: string }) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [desktopHidden, setDesktopHidden] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    main.current
      ?.querySelector('[data-slot="scroll-area-viewport"]')
      ?.scrollTo(0, 0);
    setOpen(false);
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
  const results = catalog.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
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
          className={`flex w-[328px] shrink-0 flex-col px-1 pb-1 max-lg:w-[260px] max-md:fixed max-md:top-12 max-md:bottom-0 max-md:left-0 max-md:z-30 max-md:w-[min(85vw,328px)] max-md:border-r max-md:bg-background max-md:data-[open=false]:hidden ${desktopHidden ? "md:hidden" : ""}`}
          data-open={open}
        >
          <div className="relative mx-3 mb-2">
            <LineEdit
              aria-label="Search components"
              placeholder="Search"
              value={search}
              onValueChange={setSearch}
              pClassName="w-full"
              indicatorVisible
              toolBtns={
                <>
                  <ClearBtn />
                  <button
                    type="button"
                    aria-label="Search"
                    tabIndex={-1}
                    className={InputButtonCNs}
                  >
                    <Search size={12} />
                  </button>
                </>
              }
            />
          </div>
          <ScrollArea className="min-h-0 flex-1 pr-0.5 -mr-0.5">
            <nav aria-label="Gallery navigation" className="space-y-1 py-1.5">
              {search ? (
                <>
                  <output className="px-3 py-2 text-xs text-muted-foreground">
                    {results.length} components found
                  </output>
                  {results.map((item) => (
                    <NavigationLink
                      key={item.id}
                      item={{ label: item.title, value: item.id }}
                      active={page}
                      onNavigate={close}
                    />
                  ))}
                </>
              ) : (
                <>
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
                              className={`${navLinkClassName} group cursor-default`}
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
                            <div className="my-1 space-y-1">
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
                </>
              )}
            </nav>
          </ScrollArea>
          <div className="mt-2 border-t pt-3">
            <Link
              href="/demo/settings"
              onClick={close}
              className={`${navLinkClassName} ofluent-indicator`}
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
          ref={main}
          id="main"
          tabIndex={-1}
          className="min-h-0 min-w-0 flex-1 overflow-hidden rounded-tl-lg border border-r-0 border-b-0 border-scheme/25 bg-card max-md:rounded-none"
        >
          {page === "iconography" ? (
            <Iconography />
          ) : (
            <ScrollArea className="h-full rounded-[inherit]">
              {page === "home" ? (
                <GalleryHome />
              ) : page === "elevation" ? (
                <Elevation />
              ) : ["theming", "settings"].includes(page) ? (
                <div className="gallery-view pt-0">
                  <DocsHeader
                    title={page === "settings" ? "Settings" : "Theming"}
                  />
                  <p className="mt-1 mb-7 text-sm text-muted-foreground">
                    Personalize the gallery with your preferred theme and accent
                    color.
                  </p>
                  <Appearance />
                </div>
              ) : page === "all" ? (
                <div className="gallery-view pt-0">
                  <DocsHeader title="All components" />
                  <p className="mt-1 mb-6 text-sm text-muted-foreground">
                    Explore {catalog.length} Fluent component examples.
                  </p>
                  <InfoCards
                    cards={catalog.map((item) => ({
                      label: item.title,
                      desc: item.description,
                      href: pageHref(item.id),
                      src: imageFor(item.title),
                    }))}
                  />
                </div>
              ) : ["introduction", "installation"].includes(page) ? (
                <Guide installation={page === "installation"} />
              ) : (
                <ComponentPage id={page} />
              )}
            </ScrollArea>
          )}
        </main>
      </div>
    </div>
  );
}

function imageFor(title: string) {
  const image = reference.collections
    .flatMap((collection) => collection.cardsData)
    .find((card) => card.label === title);
  return image?.src;
}
function Guide({ installation }: { installation: boolean }) {
  return (
    <article className="gallery-view pt-0">
      <DocsHeader title={installation ? "Installation" : "Introduction"} />
      <div className="gallery-guide mt-3 text-sm leading-5">
        {installation ? (
          <>
            <InfoBar
              closable={false}
              title="Under development"
              message="OFluent is currently under development. For now, copy the prompt below and paste it into your coding agent to install components in your project. Component APIs and styles may change."
            />
            <GuideSection
              id="install-with-your-agent"
              title="Install with your coding agent"
            >
              <p>
                Replace <code>&lt;GITHUB_URL&gt;</code> with the repository URL,
                or provide the path to an existing local OFluent checkout. The
                repository URL is a placeholder for now. Specify the components
                you want, then paste the prompt into your agent with your
                project open.
              </p>
              <p>
                The agent will copy components into{" "}
                <code>components/ofluent/</code>, include their supporting
                files, and integrate the styles with your app. If your project
                uses <code>src/</code>, the components go in
                <code> src/components/ofluent/</code>.
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>Open your project in your coding agent.</li>
                <li>
                  Fill in the repository URL or local checkout path and the
                  components you need.
                </li>
                <li>Copy the prompt below and ask your agent to run it.</li>
              </ol>
            </GuideSection>
            <GuideSection id="installation-prompt" title="Installation prompt">
              <InstallationPrompt prompt={installationPrompt} />
            </GuideSection>
            <GuideSection id="after-installation" title="After installation">
              <p>
                An existing checkout avoids another download. Otherwise, the
                prompt uses <code>git clone --depth 1</code> to fetch the
                current files with minimal history. You own the copied source
                and can edit it directly.
              </p>
              <p>
                <Link href="/demo/all">Explore all components</Link> to find
                usage examples, or visit{" "}
                <Link href="/demo/theming">Theming</Link> to configure your
                app&apos;s colors and surfaces.
              </p>
            </GuideSection>
          </>
        ) : (
          <>
            <InfoBar
              closable={false}
              message="OFluent is an independent project. It is not affiliated with or endorsed by Microsoft."
            />
            <GuideSection
              id="build-with-fluent-design"
              title="Build with Fluent Design"
            >
              <p>
                OFluent is a React component library inspired by WinUI 3 and the
                WinUI 3 Gallery. It brings Windows-style controls, surfaces, and
                motion to the web, with Base UI handling interactive behavior
                and Tailwind CSS providing the styles.
              </p>
            </GuideSection>
            <GuideSection
              id="websites-and-desktop-apps"
              title="For websites and desktop apps"
            >
              <p>
                Use OFluent in React websites and web apps, or in the React
                frontend of an Electron or Tauri app. Base UI provides the
                interactive React controls. In Tauri, the UI runs in the webview
                and can connect to your Rust backend through Tauri commands.
              </p>
              <p>
                The gallery uses Next.js, but your app does not need to. When
                copying components, adapt any Next.js links and images to your
                framework and configure Tailwind CSS for your build. Desktop
                window actions and native features connect through your app's
                Electron or Tauri APIs.
              </p>
            </GuideSection>
            <GuideSection
              id="customize-the-source"
              title="Source you can customize"
            >
              <p>
                Copy the components you need into your project, along with their
                styles and supporting files. The source lives in your codebase,
                so you can change the appearance and behavior to suit your app.
                OFluent is currently under development. The{" "}
                <Link href="/demo/installation">Installation page</Link>{" "}
                includes a prompt for your coding agent to handle the setup.
              </p>
            </GuideSection>
            <GuideSection id="explore-the-gallery" title="Explore the gallery">
              <p>
                Choose a component to try its states, read usage examples, and
                explore its API. Shared theme variables control surfaces, text,
                borders, and accent colors. Use{" "}
                <Link href="/demo/settings">Settings</Link> to try light, dark,
                and system themes or choose a Windows accent color.
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  <Link href="/demo/installation">Installation</Link>: set up
                  components in your project.
                </li>
                <li>
                  <Link href="/demo/all">All components</Link>: try controls and
                  read their examples and APIs.
                </li>
                <li>
                  <Link href="/demo/theming">Theming</Link>: personalize
                  surfaces and accent colors.
                </li>
              </ul>
            </GuideSection>
          </>
        )}
      </div>
    </article>
  );
}

function GuideSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="gallery-guide-section">
      <h2 id={id} className="mb-3 scroll-mt-24 text-xl leading-7 font-semibold">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
