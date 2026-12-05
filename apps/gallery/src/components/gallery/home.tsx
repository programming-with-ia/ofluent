import {
  Apps24Color,
  BookOpen24Color,
  Gauge24Color,
} from "@fluentui/react-icons";
import { InfoCards, TileCard } from "@ofluent/ui/card";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { sampleHref } from "./catalog";
import reference from "./reference-data.json";

export function GalleryHome() {
  return (
    <div className="gallery-view">
      <div className="gallery-home-hero relative isolate">
        <p className="mb-1 text-lg">Inspired by Fluent UI</p>
        <h1 className="text-[40px] leading-tight font-semibold">
          OFluent Gallery
        </h1>
        <div className="-mx-[38px] mt-18 mb-7 flex gap-4 overflow-x-auto px-[38px] pb-2">
          <TileCard
            label="Welcome to OFluent"
            desc="Build Fluent-inspired apps for web and desktop using modern tools."
            href="/demo/introduction"
            src="HomeHeaderTiles/Header-WinUI.png"
          />
          <TileCard
            label="Get Started"
            desc="Install OFluent and scaffold your first layout in just a few steps."
            href="/demo/installation"
            icon={<BookOpen24Color className="size-14" />}
          />
          <TileCard
            label="Components"
            desc="Preview accessible components like buttons, dialogs, tabs, and more."
            href="/demo/all"
            icon={<Apps24Color className="size-14" />}
          />
          <TileCard
            label="Optimized UI"
            desc="Efficient, smooth interfaces designed for speed and low overhead."
            href="/demo/introduction"
            icon={<Gauge24Color className="size-14" />}
          />
          <TileCard
            label="Base UI on GitHub"
            desc="Browse the headless primitives that power OFluent components."
            href="https://github.com/mui/base-ui"
            icon={<SegoeIcon icon="Code" className="size-14 text-5xl" />}
          />
        </div>
      </div>
      {reference.collections.map((collection) => (
        <InfoCards
          key={collection.label}
          label={collection.label}
          cards={collection.cardsData.map((card) => ({
            ...card,
            href: sampleHref(card.label),
          }))}
        />
      ))}
    </div>
  );
}
