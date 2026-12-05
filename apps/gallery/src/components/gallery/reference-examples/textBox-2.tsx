"use client";

import {
  ClearBtn,
  InputButtonCNs,
  LineEdit,
  PasswordViewBtn,
} from "@ofluent/ui/line-edit";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";

export default function Example() {
  return (
    <LineEdit
      type="password"
      pClassName="w-72"
      indicatorVisible
      className="[&:not(:placeholder-shown):not([type='text'])]:font-['Arial_Black']"
      onKeyDown={(e) => {
        e.key === "Enter" && console.log("Enter");
      }}
      placeholder="PIN"
      toolBtns={
        <>
          <PasswordViewBtn />
          <ClearBtn />
          <button
            type="button"
            aria-label="Submit PIN"
            tabIndex={-1}
            className={InputButtonCNs}
          >
            <SegoeIcon icon="Forward" />
          </button>
        </>
      }
    />
  );
}
