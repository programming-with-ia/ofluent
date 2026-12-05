"use client";
import { useId } from "react";
import { ClearBtn, LineEdit, PasswordViewBtn } from "./line-edit";

export function TextBox({
  label,
  placeholder,
  password = false,
  clearable = false,
  disabled = false,
}: {
  label: string;
  placeholder?: string;
  password?: boolean;
  clearable?: boolean;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex w-64 flex-col gap-2">
      <label htmlFor={id} className="text-sm">
        {label}
      </label>
      <LineEdit
        id={id}
        type={password ? "password" : "text"}
        placeholder={placeholder}
        disabled={disabled}
        toolBtns={
          <>
            {password && <PasswordViewBtn />}
            {(clearable || password) && <ClearBtn />}
          </>
        }
      />
    </div>
  );
}
