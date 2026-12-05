"use client";

import type { ComponentProps } from "react";
import { Select } from "./select";

export type ComboBoxProps = ComponentProps<typeof Select>;

/** Fluent's selection-only ComboBox uses the Base UI Select primitive. */
export function ComboBox(props: ComboBoxProps) {
  return <Select {...props} />;
}
