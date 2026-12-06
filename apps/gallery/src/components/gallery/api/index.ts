import { accordionApi } from "./accordion";
import { autoSuggestBoxApi } from "./autoSuggestBox";
import { breadcrumbBarApi } from "./breadcrumbBar";
import { buttonApi } from "./button";
import { calendarViewApi } from "./calendarView";
import { cardsApi } from "./cards";
import { checkboxApi } from "./checkbox";
import { comboBoxApi } from "./comboBox";
import { dialogApi } from "./dialog";
import { dropDownButtonApi } from "./dropDownButton";
import { flipViewApi } from "./flipView";
import { infoBadgeApi } from "./infoBadge";
import { infoBarApi } from "./infoBar";
import { listViewApi } from "./listView";
import { pipsPagerApi } from "./pipsPager";
import { popoverApi } from "./popover";
import { progressBarApi } from "./progressBar";
import { progressRingApi } from "./progressRing";
import { radioApi } from "./radio";
import { ratingControlApi } from "./ratingControl";
import { repeatButtonApi } from "./repeatButton";
import { scrollbarApi } from "./scrollbar";
import { settingsControlsApi } from "./settingsControls";
import { sliderApi } from "./slider";
import { spinBoxApi } from "./spinBox";
import { splitButtonApi } from "./splitButton";
import { switchApi } from "./switch";
import { tableApi } from "./table";
import { tabsApi } from "./tabs";
import { teachingTipApi } from "./teachingTip";
import { textBoxApi } from "./textBox";
import { toggleButtonApi } from "./toggleButton";
import { toggleSplitButtonApi } from "./toggleSplitButton";
import { toolTipApi } from "./toolTip";
import type { ApiReference } from "./types";

export const apiReferences = {
  settingsControls: settingsControlsApi,
  button: buttonApi,
  checkbox: checkboxApi,
  comboBox: comboBoxApi,
  autoSuggestBox: autoSuggestBoxApi,
  dialog: dialogApi,
  dropDownButton: dropDownButtonApi,
  toggleButton: toggleButtonApi,
  switch: switchApi,
  radio: radioApi,
  accordion: accordionApi,
  popover: popoverApi,
  toolTip: toolTipApi,
  scrollbar: scrollbarApi,
  tabs: tabsApi,
  spinBox: spinBoxApi,
  slider: sliderApi,
  progressBar: progressBarApi,
  progressRing: progressRingApi,
  splitButton: splitButtonApi,
  toggleSplitButton: toggleSplitButtonApi,
  repeatButton: repeatButtonApi,
  teachingTip: teachingTipApi,
  infoBadge: infoBadgeApi,
  infoBar: infoBarApi,
  ratingControl: ratingControlApi,
  breadcrumbBar: breadcrumbBarApi,
  pipsPager: pipsPagerApi,
  calendarView: calendarViewApi,
  flipView: flipViewApi,
  listView: listViewApi,
  table: tableApi,
  textBox: textBoxApi,
  cards: cardsApi,
} satisfies Record<string, ApiReference>;
