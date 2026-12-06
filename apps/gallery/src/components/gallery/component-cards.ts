import type { GalleryCardProps } from "@ofluent/ui/card";
import { catalog, componentIdByValue, pageHref } from "./catalog";
import reference from "./reference-data.json";

const sidebarComponents = reference.navigation.flatMap((entry) =>
  typeof entry === "string" || !entry.nodes ? [] : entry.nodes,
);
const sidebarComponentIds = new Set(
  sidebarComponents.map((item) => componentIdByValue[item.value] ?? item.value),
);
const unavailableDescriptions: Record<string, string> = {
  ColorPicker: "Choose a color using a spectrum, sliders, or color values.",
  ListBox: "Select an item from a list of options.",
  TreeView: "Browse and select items in a hierarchical tree.",
  CalendarDatePicker: "Choose a date from a calendar flyout.",
  DatePicker: "Choose a day, month, and year.",
  TimePicker: "Choose a time using hour and minute selectors.",
  NavigationView: "Navigate between pages with a menu and content area.",
};
export const allComponentCards: GalleryCardProps[] = [
  ...sidebarComponents.map((item) => {
    const id = componentIdByValue[item.value] ?? item.value;
    const component = catalog.find((entry) => entry.id === id);
    return {
      label: item.label,
      desc: component?.description ?? unavailableDescriptions[item.label] ?? "",
      href: component ? pageHref(id) : undefined,
      disabled: item.disabled,
      src: imageFor(item.label),
    };
  }),
  ...catalog
    .filter((item) => !sidebarComponentIds.has(item.id))
    .map((item) => ({
      label: item.title,
      desc: item.description,
      href: pageHref(item.id),
      src: imageFor(item.title),
    })),
];

function imageFor(title: string) {
  const imageNames: Record<string, string> = {
    CheckBox: "Checkbox",
    TableView: "ItemsView",
    Tabs: "TabView",
    "Settings controls": "CustomControls",
    SpinBox: "NumberBox",
    Cards: "Border",
  };
  return `ControlImages/${imageNames[title] ?? title}.png`;
}
