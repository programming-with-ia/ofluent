"use client";
import { InfoCards } from "@ofluent/ui/card";
import { InfoBar } from "@ofluent/ui/info-bar";
import { ScrollArea } from "@ofluent/ui/scroll-area";
import Link from "next/link";
import type { ReactNode } from "react";
import { Appearance } from "./appearance";
import { catalog, pageHref } from "./catalog";
import { ComponentPage, DocsHeader } from "./component-page";
import { InstallationPrompt } from "./documentation-sections";
import { Elevation } from "./elevation";
import { GalleryHome } from "./home";
import { Iconography } from "./iconography";
import { installationPrompt } from "./installation-prompt";
import reference from "./reference-data.json";

export function Gallery({ page = "home" }: { page?: string }) {
  return page === "iconography" ? (
    <Iconography />
  ) : (
    <ScrollArea className="h-full rounded-[inherit]">
      {page === "home" ? (
        <GalleryHome />
      ) : page === "elevation" ? (
        <Elevation />
      ) : ["theming", "settings"].includes(page) ? (
        <div className="gallery-view pt-0">
          <DocsHeader title={page === "settings" ? "Settings" : "Theming"} />
          <p className="mt-1 mb-7 text-sm text-muted-foreground">
            Personalize the gallery with your preferred theme.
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
                The prompt uses the OFluent repository at{" "}
                <a
                  href="https://github.com/programming-with-ia/ofluent"
                  className="underline underline-offset-4"
                >
                  github.com/programming-with-ia/ofluent
                </a>
                . You can also provide an existing local OFluent checkout.
                Specify the components you want, then paste the prompt into your
                agent with your project open.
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
                  Specify the components you need and optionally provide a local
                  checkout path.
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
