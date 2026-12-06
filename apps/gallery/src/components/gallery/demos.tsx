"use client";
import type { ComponentType } from "react";
import accordionExample0 from "./demo-examples/accordion-0";
import autoSuggestBoxExample0 from "./demo-examples/autoSuggestBox-0";
import breadcrumbBarExample0 from "./demo-examples/breadcrumbBar-0";
import breadcrumbBarExample1 from "./demo-examples/breadcrumbBar-1";
import calendarViewExample0 from "./demo-examples/calendarView-0";
import calendarViewExample1 from "./demo-examples/calendarView-1";
import cardsExample0 from "./demo-examples/cards-0";
import flipViewExample0 from "./demo-examples/flipView-0";
import flipViewExample1 from "./demo-examples/flipView-1";
import flipViewExample2 from "./demo-examples/flipView-2";
import infoBadgeExample0 from "./demo-examples/infoBadge-0";
import infoBadgeExample1 from "./demo-examples/infoBadge-1";
import infoBadgeExample2 from "./demo-examples/infoBadge-2";
import infoBarExample0 from "./demo-examples/infoBar-0";
import infoBarExample1 from "./demo-examples/infoBar-1";
import infoBarExample2 from "./demo-examples/infoBar-2";
import pipsPagerExample0 from "./demo-examples/pipsPager-0";
import pipsPagerExample1 from "./demo-examples/pipsPager-1";
import popoverExample0 from "./demo-examples/popover-0";
import progressBarExample0 from "./demo-examples/progressBar-0";
import progressBarExample1 from "./demo-examples/progressBar-1";
import progressRingExample0 from "./demo-examples/progressRing-0";
import progressRingExample1 from "./demo-examples/progressRing-1";
import ratingControlExample0 from "./demo-examples/ratingControl-0";
import ratingControlExample1 from "./demo-examples/ratingControl-1";
import ratingControlExample2 from "./demo-examples/ratingControl-2";
import repeatButtonExample0 from "./demo-examples/repeatButton-0";
import scrollbarExample0 from "./demo-examples/scrollbar-0";
import settingsControlsExample0 from "./demo-examples/settingsControls-0";
import settingsControlsExample1 from "./demo-examples/settingsControls-1";
import settingsControlsExample2 from "./demo-examples/settingsControls-2";
import sliderExample0 from "./demo-examples/slider-0";
import sliderExample1 from "./demo-examples/slider-1";
import sliderExample2 from "./demo-examples/slider-2";
import spinBoxExample0 from "./demo-examples/spinBox-0";
import splitButtonExample0 from "./demo-examples/splitButton-0";
import teachingTipExample0 from "./demo-examples/teachingTip-0";
import teachingTipExample1 from "./demo-examples/teachingTip-1";
import teachingTipExample2 from "./demo-examples/teachingTip-2";
import toggleSplitButtonExample0 from "./demo-examples/toggleSplitButton-0";
import toggleSplitButtonExample1 from "./demo-examples/toggleSplitButton-1";
import toolTipExample0 from "./demo-examples/toolTip-0";

const examples: Record<string, ComponentType<{ disabled?: boolean }>[]> = {
  settingsControls: [
    settingsControlsExample0,
    settingsControlsExample1,
    settingsControlsExample2,
  ],
  calendarView: [calendarViewExample0, calendarViewExample1],
  pipsPager: [pipsPagerExample0, pipsPagerExample1],
  flipView: [flipViewExample0, flipViewExample1, flipViewExample2],
  breadcrumbBar: [breadcrumbBarExample0, breadcrumbBarExample1],
  toggleSplitButton: [toggleSplitButtonExample0, toggleSplitButtonExample1],
  repeatButton: [repeatButtonExample0],
  teachingTip: [teachingTipExample0, teachingTipExample1, teachingTipExample2],
  ratingControl: [
    ratingControlExample0,
    ratingControlExample1,
    ratingControlExample2,
  ],
  infoBadge: [infoBadgeExample0, infoBadgeExample1, infoBadgeExample2],
  infoBar: [infoBarExample0, infoBarExample1, infoBarExample2],
  progressBar: [progressBarExample0, progressBarExample1],
  progressRing: [progressRingExample0, progressRingExample1],
  toolTip: [toolTipExample0],
  spinBox: [spinBoxExample0],
  autoSuggestBox: [autoSuggestBoxExample0],
  splitButton: [splitButtonExample0],
  slider: [sliderExample0, sliderExample1, sliderExample2],
  cards: [cardsExample0],
  popover: [popoverExample0],
  accordion: [accordionExample0],
  scrollbar: [scrollbarExample0],
};

export function ComponentDemo({
  id,
  index = 0,
  disabled = false,
}: {
  id: string;
  index?: number;
  disabled?: boolean;
}) {
  const Demo = examples[id]?.[index];
  return Demo ? <Demo disabled={disabled} /> : null;
}
