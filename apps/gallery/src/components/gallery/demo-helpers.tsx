"use client";

import { cn } from "@ofluent/ui/lib/utils";
import { RadioGroup, RadioItem } from "@ofluent/ui/radio-group";
import { Select } from "@ofluent/ui/select";
import { Switch } from "@ofluent/ui/switch";
import { type ComponentProps, useId, useState } from "react";

export const Showcase = {
  PreviewMain: ({ className, ...props }: ComponentProps<"div">) => (
    <div
      {...props}
      className={cn(
        "reference-preview-main min-w-0 flex-1 px-2 py-3",
        className,
      )}
    />
  ),
  PreviewPanel: ({ className, ...props }: ComponentProps<"div">) => (
    <div
      {...props}
      className={cn(
        "shrink-0 border-l border-foreground/4 bg-foreground/5 p-4 max-md:border-t max-md:border-t-scheme/20 max-md:border-l-0 max-w-52",
        className,
      )}
    />
  ),
};

export type AutoSidebarFields =
  | { type: "toggle"; key: string; label: string; value: boolean }
  | {
      type: "select" | "radio";
      key: string;
      label: string;
      options: readonly { value: string; label: string; desc?: string }[];
      defaultValue?: string | null;
      placeholder?: string;
    };
type Options<C extends readonly AutoSidebarFields[]> = {
  [F in C[number] as F["key"]]: F extends { type: "toggle" }
    ? boolean
    : F extends { options: readonly { value: infer V }[] }
      ? V | (F extends { defaultValue: null } ? null : never)
      : string;
};
export function useAutoSidebarFields<
  const C extends readonly AutoSidebarFields[],
>(config: C) {
  const id = useId();
  const [options, setOptions] = useState<Options<C>>(
    () =>
      Object.fromEntries(
        config.map((field) => [
          field.key,
          field.type === "toggle"
            ? field.value
            : field.defaultValue !== undefined
              ? field.defaultValue
              : field.options[0].value,
        ]),
      ) as Options<C>,
  );
  const rendered = config.map((field) =>
    field.type === "radio" ? (
      <RadioGroup
        key={field.key}
        aria-label={field.label}
        value={String(options[field.key as keyof Options<C>])}
        onValueChange={(value) =>
          setOptions((previous) => ({ ...previous, [field.key]: value }))
        }
      >
        <span className="font-medium">{field.label}</span>
        {field.options.map((option) => (
          <RadioItem
            key={option.value}
            value={option.value}
            label={option.label}
          />
        ))}
      </RadioGroup>
    ) : (
      <div key={field.key} className="text-sm">
        <label
          htmlFor={`${id}-${field.key}`}
          className="mb-2 flex items-center gap-3"
        >
          {field.label}
          {field.type === "toggle" && (
            <Switch
              id={`${id}-${field.key}`}
              checked={Boolean(options[field.key as keyof Options<C>])}
              onCheckedChange={(value) =>
                setOptions((previous) => ({ ...previous, [field.key]: value }))
              }
            />
          )}
        </label>
        {field.type === "select" && (
          <Select
            className="w-fit min-w-32"
            id={`${id}-${field.key}`}
            aria-label={field.label}
            placeholder={field.placeholder}
            value={
              options[field.key as keyof Options<C>] === null
                ? null
                : String(options[field.key as keyof Options<C>])
            }
            options={[...field.options]}
            onValueChange={(value) =>
              setOptions((previous) => ({ ...previous, [field.key]: value }))
            }
          />
        )}
        {field.type === "select" && (
          <p className="mt-1 max-w-48 text-xs leading-4.5 opacity-80">
            {
              field.options.find(
                (item) => item.value === options[field.key as keyof Options<C>],
              )?.desc
            }
          </p>
        )}
      </div>
    ),
  );
  return { options, setOptions, rendered };
}
