<p align="center">
  <img src="apps/gallery/public/ofluent-logo.png" alt="OFluent logo" width="160" />
</p>
<h1 align="center">OFluent</h1>

<p align="center">
  <a href="https://github.com/programming-with-ia/ofluent">Source repository</a> · <a href="https://github.com/programming-with-ia/ofluent/issues/new">Report a bug or request a component</a>
</p>

<p align="center">
  OFluent is an independent React component library inspired by WinUI 3 and the WinUI 3 Gallery. It is not affiliated with or endorsed by Microsoft.
</p>

<p align="center">
  OFluent uses Base UI headless primitives, React components, and Tailwind CSS. It is currently under development. Copy components into your project using the coding-agent prompt on the Installation page.
</p>

## Websites and desktop apps

Use OFluent in React websites and web apps, including the React frontend of Electron and Tauri apps. Base UI provides the interactive React controls; Tailwind CSS provides the styles. The gallery uses Next.js, but copied components can be adapted to your React framework by replacing framework-specific links and images.

In Electron, render the components in the React renderer and connect native features through your preload API. In Tauri, render them in the React webview and connect to the Rust backend through Tauri commands. Window actions and other native integrations belong to your host app. These are React UI components, not Rust widgets.

OFluent is under development. The Installation page at `/demo/installation` includes a copyable coding-agent prompt for setting up components, dependencies, styles, and assets in an existing app.

## Workspace

This is a pnpm + Turborepo monorepo:

- `apps/gallery` (`@ofluent/gallery`): the Next.js gallery, public assets, example generator, and Playwright tests.
- `packages/ui` (`@ofluent/ui`): owned Base UI components, icons, shared helpers, and common styles.

The UI package exports TypeScript source directly; Next.js compiles it through the workspace dependency. There is no separate UI build step. Existing Next.js card components and the theme-aware title bar retain their Next.js and `next-themes` dependencies.

Common styles stay together in `packages/ui/src/styles/globals.css`: theme variables, Tailwind mappings, fonts, utilities, and component styles. Simple gallery styles used in one place live in JSX Tailwind classes. Reused gallery rules, animations, and complex selectors stay in `apps/gallery/src/app/globals.css`, after the shared import:

```css
@import "@ofluent/ui/styles.css";

@source "../";
```

The shared stylesheet scans UI sources for Tailwind utilities; the gallery stylesheet adds gallery sources. Font and artwork URLs still resolve against the gallery's public assets.

## Run

Use the pnpm version pinned in `package.json`.

```sh
git clone https://github.com/programming-with-ia/ofluent
cd ofluent
pnpm install
pnpm dev
```

Open http://localhost:3000 or `/demo`. Both show the home gallery. Component pages have direct URLs, such as `/demo/button`, `/demo/dialog`, and `/demo/cards`.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
pnpm test:e2e
pnpm docs:generate  # Refresh displayed example source and syntax colors
```

Root commands run workspace tasks through Turborepo. `pnpm start` starts the gallery production server. Use `pnpm --filter @ofluent/gallery dev --port 3001` to pass app-specific options. `pnpm test:e2e` builds the gallery before running browser tests; `pnpm --filter @ofluent/gallery test:e2e` uses an existing production build. They start the app on port 3100 and use installed Microsoft Edge on Windows. On other platforms, install Chromium with `pnpm --filter @ofluent/gallery exec playwright install chromium`. Test artifacts go into the ignored `apps/gallery/test-results/` directory.

## Gallery

- Desktop title bar, 328px navigation pane, search, expandable groups, selected-item indicators, and scrollable content surface.
- Home header artwork, five horizontal tile cards, and two sample collections: 9 recently added and 16 recently updated cards.
- All 107 control illustrations, header tile artwork, and the Segoe icon font. Text uses the system Segoe UI font stack.
- Demo categories and examples: Button, DropDownButton, ToggleButton, CheckBox, ComboBox, RadioButton, ToggleSwitch, TextBox, ContentDialog, Tabs, ListView, and TableView.
- Seven additional component pages for Cards, Slider, Flyout, Expander, ScrollView, SplitButton, and AutoSuggestBox.
- Documentation sections: CLI/Manual tabs, package-manager tabs, Imports/Use panels, and expandable TSX source with copy controls and GitHub light/dark syntax colors.
- Example filename ordering prefixes are removed when displaying headings.
- Component descriptions, API summaries, and disabled-state previews.
- Working introduction, installation, theming, all-components, and settings pages.
- Responsive navigation, keyboard focus, and reduced-motion support.

Unfinished navigation entries are disabled. Informational home cards may describe samples that are not yet implemented.

Runnable examples live in `apps/gallery/src/components/gallery/reference-examples/` and `demo-examples/`. Supplemental demos live in `demos.tsx`.

## Components

Interactive components use `@base-ui/react`. Native HTML handles structural cards and collections. Lists and selectable table rows use the selection model in `packages/ui/src/lib/selection-model.ts`. There are no Radix or shadcn component dependencies. Microsoft Fluent UI supplies only the colored gallery icons through `@fluentui/react-icons`.

| Owned module in `packages/ui/src/components` | Behavior |
| --- | --- |
| `button` | Accent by default; neutral `secondary`, `ghost`, link, destructive, and other variants; four sizes; `extraVariants="pill"`. `primary` and `subtle` remain aliases |
| `repeat-button` | Pointer and Space/Enter hold repetition using Base UI's internal press-and-hold hook behind an owned adapter. `onRepeat` runs immediately, then after `delay` (400ms) every `interval` (60ms); return `false` to stop. Supports shared Button props. Demo: `/demo/repeatButton` |
| `input`, `line-edit`, `text-box`, `textarea` | Focus underline; caller refs; composable input actions; clear action; hold-to-reveal password on pointer or keyboard press, with concealment on release/leave/cancel |
| `checkbox`, `radio-group`, `switch`, `toggle` | Selection controls, mixed checkbox state, disabled states |
| `select`, `combobox`, `editable-combobox`, `slider` | Selection-only Fluent ComboBox via Base UI Select; editable suggestions via Base UI Combobox; numeric range selection |
| `dropdown-menu`, `split-button` | Keyboard menus, nested submenus, grouped items, additional actions |
| `toggle-split-button` | Toggle with an independent options menu; controlled `pressed` or local `defaultPressed` state, `onPressedChange`, shared selected appearance, and disabled actions. Demo: `/demo/toggleSplitButton` |
| `dialog`, `popover` | Modal content dialogs and anchored flyouts. Dialog exports `DialogContent`, `DialogBody`, `DialogHeader`, `DialogOverlay`, and `DialogPortal`; `DialogFooter stretch={false}` keeps action widths natural |
| `teaching-tip` | Non-modal feature tips with a pointer, title/description, icon, hero content, actions, optional light dismissal, collision handling, and focus restoration. Demo: `/demo/teachingTip` |
| `tooltip` | Arrowless tooltips; hover/focus, shared delays, Escape dismissal, and collision-aware placement. Demo: `/demo/toolTip` |
| `info-badge` | Dot, icon, and numeric notification badges; attention, informational, success, warning, and error colors. Numbers take precedence over icons. Supply `label` for standalone use or describe the badge on its parent control. Demo: `/demo/infoBadge` |
| `rating-control` | Base UI radio selection with star hover previews, keyboard navigation, optional clearing, fractional average/read-only ratings, custom icons, and form submission. Demo: `/demo/ratingControl` |
| `slider` value tooltip | Live value after a 300ms hover delay (`tooltipDelay`), immediately on keyboard focus, and throughout dragging. Closes on pointer release. `tooltipSide` selects top/bottom/left/right; defaults to top for horizontal and left for vertical. Set `showValueTooltip={false}` to hide it. |
| `tabs`, `accordion` | Selection indicators and expandable panels |
| `breadcrumb-bar` | Navigation paths with links or action items, automatic leading overflow, a Base UI menu, current-page semantics, and RTL support. Demo: `/demo/breadcrumbBar` |
| `scroll-area` | Styled vertical and horizontal scrolling |
| `card` | Content cards, tile cards, information cards, and card collections |
| `list-view` | Single, auto, or multiple selection; Ctrl/Meta toggles, Shift ranges, keyboard movement, optional smooth scrolling |
| `collection` | Composable list/table API, selectable rows, preserved range selection, and wrapping keyboard navigation |
| `table` | Additional sortable-table utility |
| `title-bar` | Composable title, icon, tool buttons, and window actions |

Base UI props are forwarded by the primitive wrappers, including controlled/uncontrolled state and `render` composition. Higher-level components such as `TextBox`, `ListView`, `Table`, and `SplitButton` expose their own typed APIs. Consult each module and its gallery API panel.

```tsx
"use client";

import { Button } from "@ofluent/ui/button";
import { Checkbox } from "@ofluent/ui/checkbox";
import { TextBox } from "@ofluent/ui/text-box";

export function Example() {
  return (
    <div className="space-y-4">
      <TextBox label="Password" password />
      <Checkbox label="Remember me" />
      <Button variant="primary">Continue</Button>
    </div>
  );
}
```

Use Base UI's `render` prop to compose a trigger with an owned button, for example `<DialogTrigger render={<Button />}>Open</DialogTrigger>`.

`Input` and `LineEdit` use the same wrapper and Base UI input. Pass `className` and `style` to the input, `pClassName` and `pStyle` to its wrapper, and `toolBtns` for action buttons. `InputButton` accepts `icon` and an optional `visibility` value from `InputButtonVisibility.onEmpty`, `.onText`, or `.onFocus`. Omitting visibility keeps the action visible. The constants also work as CSS classes. `FluentInput` supplies a clear button by default, and clearing updates both `onChange` and Base UI's `onValueChange`.

Radio controls support `RadioGroupItem size="sm|md|lg"` with a separate label, or `RadioGroupItemPlus` with label content and `indicatorProps` for the control. `RadioItem` remains a convenience wrapper: `className` styles the label and `controlClassName` styles the control.

`CardHeader` stacks its children with `flex flex-col`. Customize its `className` for other layouts, such as the gallery card's grid with a View action beside its title and description. Title bars expose `Root`, `Icon`, `Title`, `ToolButton`, and `Buttons`, plus equivalent prefixed exports such as `TitleBarTitle`. The gallery composes its title and theme toggle in its own component. Supply window action callbacks to `Buttons` or pass custom children.

## Themes

`packages/ui/src/styles/globals.css` defines light/dark surfaces, card hover/pressed fills, Fluent focus and selection indicators, control borders, typography, and Tailwind mappings. Familiar semantic CSS variable names are retained: `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `border`, `input`, and `ring`.

The shared stylesheet defines light and dark accent, hover, active, foreground, border, radius, and surface values. Choose from the 48-color Windows accent palette in Settings, or select **Default accent** to reset it.

Components include hover and press fills, animated selection indicators, popup reveals, and dialog transitions. Item-aligned selects animate their background separately so the text remains unscaled.

Base UI state attributes replace Radix state attributes. Reduced-motion preferences disable or shorten these transitions.

Appearance uses `next-themes` with light, dark, and system modes. Local storage keys are `ofluent-theme` and `ofluent-reference-accent`. Only theme and accent settings persist; demo values and actions are local previews. Expanded navigation groups are kept for the current session.

Artwork and local fonts live in `apps/gallery/public/`. The Segoe icon character map is in `packages/ui/src/lib/segoe-icons.ts`. The app uses the system Segoe UI text stack without fetching external fonts. See `packages/ui/THIRD_PARTY_NOTICES.md` for attribution.

Navigation and action symbols use the `Segoe-UI-Icons.ttf` font. The checkbox uses an SVG checkmark for its stroke-drawing animation, and the radio dot uses a CSS circle. `packages/ui/src/icons.tsx` provides semantic aliases for these glyphs; Lucide is not a dependency. The home cards use colored Fluent SVG illustrations.

```tsx
import { SegoeIcon } from "@ofluent/ui/segoe-icon";

<SegoeIcon icon="Copy" size={16} />
```

Icons are decorative by default. Give icon-only buttons an accessible label on the button.

Select roots receive their `items` collection explicitly so `Select.Value` resolves the display label instead of rendering the raw value. The Fluent `ComboBox` wraps this selection-only control and accepts `options`; its demo and usage snippet use that public API. `EditableComboBox` uses Base UI Combobox for typing and filtering in AutoSuggestBox.

`pnpm build` regenerates the source/highlight snapshots from the runnable modules before building. Shiki runs only during generation and is not shipped as a client-side highlighter.

## Selection indicator

Add `ofluent-indicator` to a positioned item to show the Fluent accent bar when it has `aria-current="page"`, `aria-selected="true"`, or `data-selected` (except `data-selected="false"`). The class supplies relative positioning and the `::before` indicator; backgrounds, focus, and selection logic belong to the component.

```tsx
<a href="/demo" className="ofluent-indicator" aria-current="page">Home</a>
<div role="option" className="ofluent-indicator" aria-selected="true">Selected item</div>
<button className="ofluent-indicator" data-selected>Selected action</button>
```

The bar uses `border-radius: 999px` and `left: var(--ind-offset, 0px)`. Set `--ind-offset` to adjust its inset; selectable table rows use `4px` and nested navigation uses `32px`. Reserve `::before` for the indicator.

## CalendarView

CalendarView at `/demo/calendarView` uses `@internationalized/date` for date arithmetic and Base UI buttons for interaction. Import `CalendarView` from `@ofluent/ui/calendar-view`. `selectedDates` / `defaultSelectedDates` and `onSelectedDatesChange` use Gregorian ISO strings (`YYYY-MM-DD`) in every displayed calendar. `selectionMode` accepts `single`, `multiple`, or `none`.

`displayDate` / `defaultDisplayDate` and `displayMode` / `defaultDisplayMode` control navigation separately from selection. Their change callbacks support controlled use. `minDate`, `maxDate`, and `isDateUnavailable` limit selection. Arrow keys move focus; Enter or Space activates. Home/End move to period endpoints, PageUp/PageDown navigate periods, and Ctrl+Up/Down change the view. Localized week starts, `firstDayOfWeek`, RTL, today highlighting, and reduced motion are supported. `isGroupLabelVisible` and `isOutOfScopeEnabled` control group labels and dimming. `isResetEnabled` adds the optional header reset action for returning to today.

CalendarView includes circular highlights, a selected-date ring, and a weekday strip. The gallery includes selection, calendar, and language options plus a controlled booking example with leap-day selection and blackout dates. Supported calendars are Gregorian, Buddhist, Japanese, Taiwan, Persian, Indian, Hebrew, Islamic civil/tabular/UmAlQura, Coptic, Ethiopic, and Ethiopic Amete Alem. The gallery API table lists all props.

## Structure

```text
apps/gallery/
  src/app/                    # Next.js routes; globals.css imports UI and adds gallery styles
  src/components/gallery/     # Gallery shell, demos, and generated examples
  src/components/             # Gallery theme provider and supporting views
  public/                     # Artwork and local fonts
  scripts/generate-example-docs.mjs
  tests/                      # Playwright tests and reference fixtures
  next.config.ts
  playwright.config.ts
packages/ui/
  src/components/             # Owned Base UI component library
  src/lib/                    # Utilities, selection model, theme, and icon map
  src/icons.tsx               # Semantic icon aliases
  src/segoe-icon.tsx
  src/styles/globals.css      # Common theme, base, utility, and component styles
  package.json                # Component, helper, and stylesheet exports
docs/reference-examples.json  # Archived demo source
biome.json                    # Shared formatting and lint rules
pnpm-workspace.yaml           # Workspace packages
turbo.json                    # Task graph and cache outputs
```

## Additional components

The icon browser at `/demo/iconography` includes 1,489 WinUI Gallery icons supported by the bundled font with tagged search, selectable previews, Unicode details, a scrolling tile grid, and JSX/glyph/Unicode copy actions. Import `SegoeIcon` from `@ofluent/ui/segoe-icon`. Existing OFluent names remain supported, and StockUp/StockDown use the corrected WinUI codepoints. To refresh metadata from a local WinUI Gallery checkout, run `node apps/gallery/scripts/import-icons.mjs "<path-to-winui-gallery>/WinUIGallery/Samples/Iconography/IconsData.json"` from the repository root. Attribution is in `packages/ui/THIRD_PARTY_NOTICES.md`.


Before modifying Next.js behavior, read the relevant bundled guide in `apps/gallery/node_modules/next/dist/docs/`, as required by `AGENTS.md`. The existing Tailwind Turbopack integration remains in `next.config.ts`.

ProgressBar and ProgressRing use Base UI progress semantics with determinate (`value={50}`) and indeterminate (`value={null}`) modes. Import from `@ofluent/ui/progress-bar` or `@ofluent/ui/progress-ring` and provide a `label`. The bar supports `state="paused"` and `state="error"`; the ring supports `active={false}`. Both include animated indeterminate states. See `packages/ui/THIRD_PARTY_NOTICES.md` for attribution.

ScrollArea uses Base UI for viewport synchronization, dragging, and track interaction, with thin indicators that expand on scrollbar hover. Arrow buttons scroll on click or hold. Both axes and `dir="rtl"` are supported. Keep a bounded size with `className`; use `viewportProps` for a region label and viewport event handlers, and `viewportClassName` for viewport styles. Import from `@ofluent/ui/scroll-area`.

Customize the scrollbar in CSS using `.fluent-scrollbar`, `.fluent-scrollbar-thumb::before`, `.fluent-scrollbar-button`, and `[data-slot="scrollbar-icon"]`. Scope overrides to your ScrollArea class, for example:

```css
.my-scroll-area {
  --scrollbar-thumb: var(--primary);
  --scrollbar-thumb-hover: var(--primary);
  --scrollbar-track: var(--accent);
  --scrollbar-size: 12px;
  --scrollbar-thumb-size: 8px;
  --scrollbar-indicator-size: 2px;
}
```

Other variables include `--scrollbar-thumb-pressed`, `--scrollbar-thumb-min`, `--scrollbar-arrow`, `--scrollbar-arrow-hover`, `--scrollbar-radius`, `--scrollbar-thumb-radius`, `--scrollbar-inset`, `--scrollbar-expand-duration`, and `--scrollbar-fade-duration`. The thumb has fully rounded ends, the expanded track is rounded, and scrollbars sit 2px inside the viewport edges by default. Native viewport keyboard, wheel, and touch scrolling remain available. Scrollbar arrows stay out of the tab order; keyboard users operate the viewport. Reduced motion and forced colors have dedicated styles. The track uses a translucent CSS approximation of acrylic. Source attribution is in `packages/ui/THIRD_PARTY_NOTICES.md`.

FlipView uses `embla-carousel-react` 8.6 with 16×38 hover arrows (38×16 vertically), a 150ms fade, and theme-aware surfaces. Import `FlipView`, `FlipViewItem`, and optional `FlipViewApi` from `@ofluent/ui/flip-view`. Use `orientation`, `loop`, `disabled`, `dir`, `selectedIndex` / `defaultSelectedIndex`, and `onSelectedIndexChange`; give each item a `label`. `opts`, `plugins`, and `setApi` expose typed Embla configuration and API access. Size the view through `className` or `style` (default 480×270). Focus the view to navigate with arrow keys, Home, and End. Hidden slides are inert; touch, reduced motion, and forced colors are supported. Examples at `/demo/flipView` include landscape images, interactive custom content, controlled selection, API access, and vertical navigation. See the [Embla React guide](https://www.embla-carousel.com/docs/v8/get-started/react) and `packages/ui/THIRD_PARTY_NOTICES.md` for sample-image attribution.

FlipView slide changes use a 500ms cubic ease-out (`1 - (1 - t)^3`), including keyboard, controlled selection, and API navigation. Dragging retains Embla's native physics. Reduced motion and explicit jump navigation remain instant. `opts.duration` controls Embla physics rather than the fixed slide-change tween. The Embla 8 engine integration is isolated in `packages/ui/src/lib/flip-view-motion.ts` and must be checked when upgrading Embla.

PipsPager is available at `/demo/pipsPager`, with an eight-image FlipView integration and a ten-page options example. Import from `@ofluent/ui/pips-pager`. Use `numberOfPages`, `maxVisiblePips` (default 5), `selectedPageIndex` / `defaultSelectedPageIndex`, and `onSelectedPageIndexChange`. `orientation`, `previousButtonVisibility`, `nextButtonVisibility`, and `wrapMode` configure its behavior. Arrow visibility accepts `visible`, `visibleOnPointerOver`, or `collapsed` (default). Unavailable arrows retain space but are hidden. Hover arrows also appear on keyboard focus. Arrow keys move pip focus; Enter or Space selects. Home and End focus the endpoints. Negative page counts allow an unknown total. The component uses Base UI buttons, supports RTL, disabled states, reduced motion, and forced colors.
