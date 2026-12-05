"use client";

import { Input as Primitive } from "@base-ui/react/input";
import type {
  ComponentProps,
  CSSProperties,
  ReactNode,
  SyntheticEvent,
} from "react";
import {
  lineEditActionClassNames,
  lineEditInputClassNames,
  lineEditRootClassNames,
} from "../lib/component-class-names";
import { clsxLite, cn, orUndefined } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

export { lineEditActionClassNames as InputButtonCNs } from "../lib/component-class-names";

export const InputButtonVisibility = {
  onEmpty: "only-empty",
  onText: "only-text",
  onFocus: "only-focus",
} as const;

export type InputButtonVisibility =
  (typeof InputButtonVisibility)[keyof typeof InputButtonVisibility];

export type InputProps = Omit<Primitive.Props, "className" | "style"> & {
  className?: string;
  pClassName?: string;
  toolBtns?: ReactNode;
  indicatorVisible?: boolean;
  pStyle?: CSSProperties;
  style?: CSSProperties;
};

export function InputWrapper({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-input-wrapper
      className={cn(lineEditRootClassNames, className)}
    />
  );
}

export function LineEdit({
  className,
  pClassName,
  toolBtns,
  indicatorVisible,
  pStyle,
  children,
  placeholder = "",
  ...props
}: InputProps) {
  return (
    <InputWrapper
      className={pClassName}
      style={pStyle}
      data-indicator={orUndefined(indicatorVisible)}
    >
      <Primitive
        {...props}
        placeholder={placeholder}
        data-slot="input"
        className={cn(lineEditInputClassNames, className)}
      />
      {toolBtns && (
        <div className="inline-flex items-center pr-1">{toolBtns}</div>
      )}
      {children}
    </InputWrapper>
  );
}

export function getCurrentInput(event: SyntheticEvent<HTMLElement>) {
  return (
    event.currentTarget
      .closest("[data-input-wrapper]")
      ?.querySelector("input") ?? undefined
  );
}

export function InputButton({
  className,
  icon,
  visibility,
  type = "button",
  ...props
}: Omit<ComponentProps<"button">, "children"> & {
  icon: ReactNode;
  visibility?: InputButtonVisibility;
}) {
  return (
    <button
      {...props}
      type={type}
      className={cn(lineEditActionClassNames, visibility, className)}
    >
      {icon}
    </button>
  );
}

export function ClearBtn({
  onClick,
  children,
  ...props
}: ComponentProps<"button">) {
  return (
    <InputButton
      aria-label="Clear text"
      tabIndex={-1}
      visibility={InputButtonVisibility.onText}
      {...props}
      icon={children ?? <SegoeIcon icon="Clear" />}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const input = getCurrentInput(event);
        if (!input || input.disabled || input.readOnly) return;
        // Bypass React's value tracker so the input event updates React and Base UI.
        Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          "value",
        )?.set?.call(input, "");
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.focus();
      }}
    />
  );
}

export function PasswordViewBtn({
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onBlur,
  onKeyDown,
  onKeyUp,
  className,
  children,
  ...props
}: ComponentProps<"button">) {
  function reveal(event: SyntheticEvent<HTMLElement>, show: boolean) {
    const input = getCurrentInput(event);
    if (!input || input.disabled || !["password", "text"].includes(input.type))
      return;
    input.type = show ? "text" : "password";
  }
  return (
    <InputButton
      aria-label="Reveal password"
      tabIndex={-1}
      visibility={InputButtonVisibility.onText}
      {...props}
      className={clsxLite("select-none", className)}
      icon={children ?? <SegoeIcon icon="View" />}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.defaultPrevented || event.button !== 0) return;
        event.preventDefault();
        getCurrentInput(event)?.focus();
        reveal(event, true);
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        reveal(event, false);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        reveal(event, false);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        reveal(event, false);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        reveal(event, false);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented && [" ", "Enter"].includes(event.key)) {
          event.preventDefault();
          reveal(event, true);
        }
      }}
      onKeyUp={(event) => {
        onKeyUp?.(event);
        reveal(event, false);
      }}
    />
  );
}

export function FluentInput(props: InputProps) {
  return <LineEdit {...props} toolBtns={props.toolBtns ?? <ClearBtn />} />;
}
