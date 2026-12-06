import {
  Apps24Color,
  BookOpen24Color,
  Gauge24Color,
} from "@fluentui/react-icons";
import { InfoCards, TileCard } from "@ofluent/ui/card";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import GithubIcon from "@/components/github-icon";
import { allComponentCards } from "./component-cards";

const homeCollections = [
  {
    label: "Recently added samples",
    components: ["Settings controls", "CalendarView", "FlipView", "PipsPager"],
  },
  {
    label: "Recently updated samples",
    components: [
      "Button",
      "InfoBar",
      "SplitButton",
      "AutoSuggestBox",
      "CheckBox",
      "ListView",
      "ContentDialog",
      "Slider",
      "TextBox",
    ],
  },
].map((collection) => ({
  label: collection.label,
  cards: collection.components.flatMap((label) => {
    const card = allComponentCards.find((item) => item.label === label);
    return card ? [card] : [];
  }),
}));

export function GalleryHome() {
  return (
    <div className="gallery-view overflow-x-clip [contain:inline-size]">
      <div className="gallery-home-hero relative isolate">
        <p className="mb-1 text-lg">Inspired by Fluent UI</p>
        <h1 className="text-[40px] leading-tight font-semibold">
          OFluent Gallery
        </h1>
        <div className="-mx-[38px] mt-14 mb-7 flex gap-3 overflow-x-auto no-scrollbar px-[38px] pb-2 max-lg:-mx-7 max-lg:px-7 max-md:-mx-5 max-md:px-5">
          <TileCard
            label="Welcome to OFluent"
            desc="Build Fluent-inspired apps for web and desktop."
            href="/demo/introduction"
            src="ofluent-logo.png"
          />
          <TileCard
            label="Get Started"
            desc="Install OFluent and build your first layout."
            href="/demo/installation"
            icon={<BookOpen24Color className="size-9" />}
          />
          <TileCard
            label="Components"
            desc="Explore accessible buttons, dialogs, tabs, and more."
            href="/demo/all"
            icon={<Apps24Color className="size-9" />}
          />
          <TileCard
            label="Optimized UI"
            desc="Build smooth interfaces with low overhead."
            href="/demo/introduction"
            icon={<Gauge24Color className="size-9" />}
          />
          <TileCard
            label="Star on GitHub"
            desc="Give OFluent a star on GitHub."
            href="https://github.com/programming-with-ia/ofluent"
            icon={<GithubIcon className="size-9" />}
          />
          <TileCard
            label="Base UI on GitHub"
            desc="Explore the headless components behind OFluent."
            href="https://github.com/mui/base-ui"
            icon={<SegoeIcon icon="Code" className="size-9 text-4xl" />}
          />
        </div>
      </div>
      {homeCollections.map((collection) => (
        <InfoCards
          key={collection.label}
          label={collection.label}
          cards={collection.cards}
        />
      ))}
    </div>
  );
}
