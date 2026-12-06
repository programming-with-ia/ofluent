import type {
  SettingsCardProps,
  SettingsExpanderProps,
  SettingsGroupProps,
  SettingsPanelRowProps,
} from "@ofluent/ui/settings";
import { type ApiReference, defineApiComponent } from "./types";

const headerProps = [
  {
    name: "header",
    type: "ReactNode",
    required: true,
    description: "The setting or section name.",
  },
  {
    name: "description",
    type: "ReactNode",
    description: "Additional information below the header.",
  },
  {
    name: "icon",
    type: "ReactNode",
    description: "Optional decorative 20px icon.",
  },
] as const;

export const settingsControlsApi = {
  components: [
    defineApiComponent<SettingsCardProps>({
      componentName: "SettingsCard",
      description:
        "A setting row inspired by Community Toolkit SettingsCard. Use children for controls, or href/onClick for a whole-card action. Interactive children must not be placed in action cards. Disabled control cards use inert to remove their descendants from interaction and the tab order. Controls need their own accessible labels.",
      props: [
        ...headerProps,
        {
          name: "children",
          type: "ReactNode",
          description:
            "Controls in a non-clickable row. Wraps below the header in containers under 476px.",
        },
        {
          name: "href",
          type: "string",
          description:
            "Renders a native navigation link. Mutually exclusive with children and onClick.",
        },
        {
          name: "onClick",
          type: "MouseEventHandler<HTMLButtonElement>",
          description:
            "Renders a native action button. Mutually exclusive with children and href.",
        },
        {
          name: "disabled",
          type: "boolean",
          defaultValue: "false",
          description: "Disables the action, navigation, or child controls.",
        },
        {
          name: "className",
          type: "string",
          description: "Overrides the card styles.",
        },
      ],
    }),
    defineApiComponent<SettingsPanelRowProps>({
      componentName: "SettingsPanelRow",
      description:
        "A control row for SettingsExpander panels. Owns its indentation, responsive layout, and separator. Controls need their own accessible labels.",
      props: [
        ...headerProps,
        {
          name: "children",
          type: "ReactNode",
          description:
            "Row controls. Wraps below the header in containers under 476px.",
        },
        {
          name: "disabled",
          type: "boolean",
          defaultValue: "false",
          description:
            "Disables child controls and removes them from the tab order.",
        },
        {
          name: "className",
          type: "string",
          description: "Overrides the row styles.",
        },
      ],
    }),
    defineApiComponent<SettingsExpanderProps>({
      componentName: "SettingsExpander",
      description:
        "A single Base UI Accordion item. Use SettingsPanelRow for control rows or provide custom panel content.",
      props: [
        ...headerProps,
        {
          name: "headerContent",
          type: "ReactNode",
          description:
            "An independent header control before the chevron. Supply its accessible label.",
        },
        {
          name: "children",
          type: "ReactNode",
          description:
            "Expanded settings or custom content. Collapsed content leaves the tab order.",
        },
        { name: "open", type: "boolean", description: "Controls expansion." },
        {
          name: "defaultOpen",
          type: "boolean",
          defaultValue: "false",
          description: "Initial uncontrolled expansion.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Runs when expansion changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          defaultValue: "false",
          description:
            "Disables expansion and interaction with header and panel controls.",
        },
        {
          name: "className",
          type: "string",
          description: "Overrides the outer container styles.",
        },
      ],
    }),
    defineApiComponent<SettingsGroupProps>({
      componentName: "SettingsGroup",
      props: [
        headerProps[0],
        headerProps[1],
        {
          name: "children",
          type: "ReactNode",
          description: "Cards and expanders in this section.",
        },
        {
          name: "className",
          type: "string",
          description: "Overrides the section spacing and styles.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
