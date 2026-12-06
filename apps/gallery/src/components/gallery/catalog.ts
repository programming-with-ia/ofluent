import reference from "./reference-data.json";

export const extraComponents = [
  {
    id: "settingsControls",
    title: "Settings controls",
    description:
      "Organize preferences with settings cards, expandable rows, and labeled groups.",
    usage: {
      imports:
        'import { SettingsCard, SettingsExpander, SettingsGroup, SettingsPanelRow } from "@ofluent/ui/settings";\nimport { Switch } from "@ofluent/ui/switch";',
      use: '<SettingsGroup header="Preferences">\n  <SettingsCard header="Notifications" description="Receive app updates.">\n    <Switch aria-label="Notifications" />\n  </SettingsCard>\n</SettingsGroup>',
    },
    examples: [
      { name: "Cards with controls, actions, and navigation" },
      { name: "Expandable settings with an independent header control" },
      { name: "App rows with options menus" },
    ],
  },
  {
    id: "calendarView",
    title: "CalendarView",
    description:
      "Select dates in an always-visible calendar and navigate by month, year, or decade.",
    usage: {
      imports: 'import { CalendarView } from "@ofluent/ui/calendar-view";',
      use: '<CalendarView aria-label="Choose dates" selectionMode="multiple" defaultSelectedDates={["2026-12-03"]} />',
    },
    examples: [
      { name: "A calendar with selection, language, and calendar options" },
      { name: "Controlled selection, date limits, and blackout dates" },
    ],
  },
  {
    id: "pipsPager",
    title: "PipsPager",
    description:
      "Navigate between pages with small indicators that scroll to keep the selected page centered.",
    usage: {
      imports: 'import { PipsPager } from "@ofluent/ui/pips-pager";',
      use: '<PipsPager numberOfPages={10} previousButtonVisibility="visible" nextButtonVisibility="visible" />',
    },
    examples: [
      { name: "PipsPager integrated with FlipView" },
      { name: "Orientation, navigation buttons, and wrapping" },
    ],
  },
  {
    id: "flipView",
    title: "FlipView",
    description:
      "Browse images or custom content one item at a time with hover arrows, touch dragging, and keyboard navigation.",
    usage: {
      imports:
        'import { FlipView, FlipViewItem } from "@ofluent/ui/flip-view";',
      use: '<FlipView aria-label="Photos">\n  <FlipViewItem label="Cliff"><img src="/SampleMedia/cliff.jpg" alt="Cliff overlooking the sea" /></FlipViewItem>\n  <FlipViewItem label="Grapes"><img src="/SampleMedia/grapes.jpg" alt="Grapes on a vine" /></FlipViewItem>\n</FlipView>',
    },
    examples: [
      { name: "A simple FlipView with images" },
      { name: "Custom content and controlled selection" },
      { name: "A vertical FlipView" },
    ],
  },
  {
    id: "breadcrumbBar",
    title: "BreadcrumbBar",
    description:
      "Navigate a hierarchy using a path of links. Earlier locations move into an overflow menu when space is limited.",
    usage: {
      imports: 'import { BreadcrumbBar } from "@ofluent/ui/breadcrumb-bar";',
      use: '<BreadcrumbBar items={[{ id: "home", label: "Home", href: "/" }, { id: "documents", label: "Documents" }]} />',
    },
    examples: [
      { name: "A navigation path with links" },
      { name: "Responsive overflow and folder navigation" },
    ],
  },
  {
    id: "toggleSplitButton",
    title: "ToggleSplitButton",
    description:
      "Toggle an option with the main button and open a separate menu of related choices with the arrow.",
    usage: {
      imports:
        'import { ToggleSplitButton } from "@ofluent/ui/toggle-split-button";',
      use: '<ToggleSplitButton defaultPressed actions={[{ label: "Yellow", onClick: () => setColor("yellow") }]} menuLabel="Highlight color">Highlight</ToggleSplitButton>',
    },
    examples: [
      { name: "A toggle with a separate options menu" },
      { name: "Controlled notifications" },
    ],
  },
  {
    id: "repeatButton",
    title: "RepeatButton",
    description:
      "Perform an action once on press, then repeatedly while holding the pointer, Space, or Enter.",
    usage: {
      imports: 'import { RepeatButton } from "@ofluent/ui/repeat-button";',
      use: "<RepeatButton onRepeat={() => setCount((value) => value + 1)}>Add one</RepeatButton>",
    },
    examples: [{ name: "A button that repeats while held" }],
  },
  {
    id: "teachingTip",
    title: "TeachingTip",
    description:
      "Introduce features with an anchored teaching surface, optional actions, and a pointer to its target.",
    usage: {
      imports:
        'import { TeachingTip, TeachingTipContent, TeachingTipTrigger } from "@ofluent/ui/teaching-tip";\nimport { Button } from "@ofluent/ui/button";',
      use: '<TeachingTip>\n  <TeachingTipTrigger render={<Button />}>Show tip</TeachingTipTrigger>\n  <TeachingTipContent title="A new feature" description="Discover what you can do." />\n</TeachingTip>',
    },
    examples: [
      { name: "A targeted teaching tip" },
      { name: "Actions, placement, and light dismissal" },
      { name: "A teaching tip with hero content" },
    ],
  },
  {
    id: "ratingControl",
    title: "RatingControl",
    description:
      "View an average rating or choose your own rating using stars or custom icons.",
    usage: {
      imports: 'import { RatingControl } from "@ofluent/ui/rating-control";',
      use: '<RatingControl label="Rate this item" placeholderValue={3.5} caption="312 ratings" />',
    },
    examples: [
      { name: "A basic rating control" },
      { name: "A rating with a placeholder value" },
      { name: "Read-only ratings and custom icons" },
    ],
  },
  {
    id: "infoBadge",
    title: "InfoBadge",
    description:
      "Draw attention to new activity with a small dot, icon, or numeric badge.",
    usage: {
      imports: 'import { InfoBadge } from "@ofluent/ui/info-badge";',
      use: '<InfoBadge value={7} label="7 unread messages" />',
    },
    examples: [
      { name: "Dot, icon, and numeric badges" },
      { name: "Severity styles" },
      { name: "A badge on an inbox button" },
    ],
  },
  {
    id: "infoBar",
    title: "InfoBar",
    description:
      "Display an inline informational, success, warning, or error message with optional actions and dismissal.",
    usage: {
      imports: 'import { InfoBar } from "@ofluent/ui/info-bar";',
      use: '<InfoBar title="Saved" message="Your changes have been saved." severity="success" />',
    },
    examples: [
      { name: "A closable InfoBar with severity options" },
      { name: "Message length and actions" },
      { name: "Icon and close button visibility" },
    ],
  },
  {
    id: "progressBar",
    title: "ProgressBar",
    description:
      "Show task completion with determinate or indeterminate progress, including paused and error states.",
    examples: [
      { name: "Indeterminate progress" },
      { name: "Determinate progress" },
    ],
  },
  {
    id: "progressRing",
    title: "ProgressRing",
    description:
      "Show task completion or ongoing activity in a compact animated ring.",
    examples: [
      { name: "Indeterminate progress" },
      { name: "Determinate progress" },
    ],
  },
  {
    id: "toolTip",
    title: "ToolTip",
    description:
      "Display a short description when an element is hovered or receives keyboard focus.",
    examples: [{ name: "Tooltips on all four sides" }],
  },
  {
    id: "spinBox",
    title: "SpinBox",
    description:
      "Enter integers or decimals with inline, stacked, or compact flyout step controls. Hold a button to repeat.",
    examples: [{ name: "Integer and decimal spin boxes" }],
  },
  {
    id: "slider",
    title: "Slider",
    description: "Select a value from a range by moving a thumb along a track.",
    examples: [
      { name: "A basic slider" },
      { name: "A range slider" },
      { name: "Steps and marks" },
    ],
  },
  {
    id: "cards",
    title: "Cards",
    description:
      "Tile cards, information cards, and content surfaces from the original gallery.",
    examples: [{ name: "Tile, information, and content cards" }],
  },
  {
    id: "popover",
    title: "Flyout",
    description:
      "Show contextual information in an anchored, non-modal surface.",
    examples: [{ name: "A basic flyout" }],
  },
  {
    id: "accordion",
    title: "Expander",
    description: "Expand and collapse sections of related content.",
    examples: [{ name: "Expandable panels" }],
  },
  {
    id: "scrollbar",
    title: "ScrollView",
    description: "A scrollable container with Fluent scrollbars.",
    examples: [{ name: "A scrollable list" }],
  },
  {
    id: "splitButton",
    title: "SplitButton",
    description: "Combine a primary action with a menu of related actions.",
    examples: [{ name: "Save with additional actions" }],
  },
  {
    id: "autoSuggestBox",
    title: "AutoSuggestBox",
    description:
      "Search and select an option from a collection of suggestions.",
    examples: [{ name: "Searchable font selection" }],
  },
];
export const catalog = [...reference.components, ...extraComponents];
export const pageIds = [
  "home",
  "introduction",
  "installation",
  "theming",
  "all",
  "settings",
  "iconography",
  "elevation",
  ...catalog.map((component) => component.id),
];
export const componentIdByValue: Record<string, string> = {
  "date-and-time.calendarview": "calendarView",
  "navigation.pipspager": "pipsPager",
  "collections.flipview": "flipView",
  "navigation.breadcrumbbar": "breadcrumbBar",
  "basic-input.togglesplitbutton": "toggleSplitButton",
  "basic-input.repeatbutton": "repeatButton",
  "dialogs-and-flyouts.teachingtip": "teachingTip",
  "basic-input.ratingcontrol": "ratingControl",
  "status-and-info.infobadge": "infoBadge",
  "status-and-info.infobar": "infoBar",
  "status-and-info.progressbar": "progressBar",
  "status-and-info.progressring": "progressRing",
  "status-and-info.tooltip": "toolTip",
  "basic-input.button": "button",
  "basic-input.dropdownbutton": "dropDownButton",
  "basic-input.togglebutton": "toggleButton",
  "basic-input.checkbox": "checkbox",
  "basic-input.combobox": "comboBox",
  "basic-input.radiobutton": "radio",
  "basic-input.toggleswitch": "switch",
  "basic-input.slider": "slider",
  "basic-input.splitbutton": "splitButton",
  "collections.listview": "listView",
  "collections.tableview": "table",
  "dialogs-and-flyouts.contentdialog": "dialog",
  "dialogs-and-flyouts.flyout": "popover",
  "layout.expander": "accordion",
  "navigation.tabs": "tabs",
  "text.textbox": "textBox",
  "text.numberbox": "spinBox",
  "text.autosuggestbox": "autoSuggestBox",
};
export function pageHref(id: string) {
  return id === "home" ? "/demo" : `/demo/${id}`;
}
export function sampleHref(label: string) {
  const match = catalog.find(
    (component) => component.title.toLowerCase() === label.toLowerCase(),
  );
  return match ? pageHref(match.id) : undefined;
}
