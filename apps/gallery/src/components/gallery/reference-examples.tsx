"use client";
import Example0 from "./reference-examples/button-0";
import Example1 from "./reference-examples/button-1";
import Example2 from "./reference-examples/checkbox-0";
import Example3 from "./reference-examples/comboBox-0";
import Example4 from "./reference-examples/dialog-0";
import Example5 from "./reference-examples/dialog-1";
import Example6 from "./reference-examples/dropDownButton-0";
import Example7 from "./reference-examples/dropDownButton-1";
import Example8 from "./reference-examples/dropDownButton-2";
import ReferencelistView0 from "./reference-examples/listView-0";
import ReferencelistView1 from "./reference-examples/listView-1";
import Example9 from "./reference-examples/radio-0";
import Example10 from "./reference-examples/switch-0";
import Referencetable0 from "./reference-examples/table-0";
import Example11 from "./reference-examples/tabs-0";
import Example12 from "./reference-examples/tabs-1";
import SegmentedToolExample from "./reference-examples/tabs-2";
import Example13 from "./reference-examples/textBox-0";
import Example14 from "./reference-examples/textBox-1";
import Example15 from "./reference-examples/textBox-2";
import TextareaExample from "./reference-examples/textBox-3";
import Example16 from "./reference-examples/toggleButton-0";
export const referenceExamples = {
  listView: [ReferencelistView0, ReferencelistView1],
  table: [Referencetable0],

  button: [Example0, Example1],
  checkbox: [Example2],
  comboBox: [Example3],
  dialog: [Example4, Example5],
  dropDownButton: [Example6, Example7, Example8],
  radio: [Example9],
  switch: [Example10],
  tabs: [Example11, Example12, SegmentedToolExample],
  textBox: [Example13, Example14, Example15, TextareaExample],
  toggleButton: [Example16],
};

export const referenceWrappers = {
  button: [false, true],
  checkbox: [false],
  comboBox: [false],
  dialog: [false, true],
  dropDownButton: [false, true, true],
  listView: [false, true],
  radio: [false],
  switch: [false],
  table: [false],
  tabs: [false, true, true],
  textBox: [false, true, true, false],
  toggleButton: [false],
};
