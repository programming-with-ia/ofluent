"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { clsxLite, cn, orUndefined } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

export type RatingControlProps = Omit<
  ComponentProps<"div">,
  "children" | "defaultValue"
> & {
  label: string;
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  placeholderValue?: number;
  maxRating?: number;
  clearEnabled?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  caption?: ReactNode;
  icon?: ReactNode;
  filledIcon?: ReactNode;
  name?: string;
};

/** Whole-star input with fractional average ratings and optional clearing. */
export function RatingControl({
  label,
  value,
  defaultValue = null,
  onValueChange,
  placeholderValue = 0,
  maxRating = 5,
  clearEnabled = true,
  readOnly = false,
  disabled = false,
  caption,
  icon = <SegoeIcon icon="FavoriteStar" size={16} />,
  filledIcon = <SegoeIcon icon="FavoriteStarFill" size={16} />,
  name,
  className,
  ...props
}: RatingControlProps) {
  const captionId = useId();
  const [localValue, setLocalValue] = useState(defaultValue);
  const [preview, setPreview] = useState<number | null>(null);
  const count = Number.isFinite(maxRating)
    ? Math.max(1, Math.floor(maxRating))
    : 5;
  const rawValue = value === undefined ? localValue : value;
  const selected =
    rawValue != null && Number.isFinite(rawValue) && rawValue > 0
      ? Math.min(count, readOnly ? rawValue : Math.max(1, Math.round(rawValue)))
      : null;
  const placeholder = Number.isFinite(placeholderValue)
    ? Math.min(count, Math.max(0, placeholderValue))
    : 0;
  const activePreview = !disabled && !readOnly ? preview : null;
  const displayed = activePreview ?? selected ?? placeholder;
  const isPlaceholder = activePreview === null && selected === null;
  const change = (next: number | null) => {
    if (disabled || readOnly || next === selected) return;
    if (value === undefined) setLocalValue(next);
    onValueChange?.(next);
  };
  const glyph = (rating: number) => {
    const fill = Math.min(1, Math.max(0, displayed - rating + 1));
    return (
      <span
        aria-hidden="true"
        className={clsxLite(
          "pointer-events-none relative inline-flex size-4 text-muted-foreground transition-transform duration-100",
          activePreview !== null && rating <= activePreview && "scale-125",
        )}
      >
        {icon}
        <span
          data-slot="rating-fill"
          className={clsxLite(
            "absolute inset-y-0 start-0 inline-flex overflow-hidden",
            isPlaceholder ? "text-foreground" : "text-primary",
          )}
          style={{ width: `${fill * 100}%` }}
        >
          <span className="inline-flex size-4 shrink-0">{filledIcon}</span>
        </span>
      </span>
    );
  };
  const ratings = Array.from({ length: count }, (_, index) => index + 1);
  return (
    <div
      {...props}
      data-slot="rating-control"
      data-value={selected ?? ""}
      data-placeholder={orUndefined(isPlaceholder)}
      data-disabled={orUndefined(disabled)}
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-x-2 text-sm",
        disabled && "opacity-50",
        className,
      )}
    >
      {readOnly ? (
        <div
          role="img"
          aria-label={`${label}: ${displayed} out of ${count}${isPlaceholder ? ", average rating" : ""}`}
          aria-describedby={caption ? captionId : undefined}
          className="inline-flex flex-wrap"
        >
          {ratings.map((rating) => (
            <span
              key={rating}
              className="inline-flex size-6 items-center justify-center"
            >
              {glyph(rating)}
            </span>
          ))}
        </div>
      ) : (
        <RadioGroup
          value={selected}
          onValueChange={(next) => change(next)}
          disabled={disabled}
          name={name}
          aria-label={label}
          aria-describedby={captionId}
          className="inline-flex flex-wrap"
          onPointerLeave={() => setPreview(null)}
          onKeyDownCapture={(event) => {
            setPreview(null);
            if (!disabled && (event.key === "Home" || event.key === "End")) {
              event.preventDefault();
              const items = event.currentTarget.querySelectorAll<HTMLElement>(
                '[data-slot="rating-item"]',
              );
              const index = event.key === "Home" ? 0 : count - 1;
              items[index]?.focus();
              change(index + 1);
            }
            if (
              clearEnabled &&
              !disabled &&
              (event.key === "Delete" || event.key === "Backspace")
            ) {
              event.preventDefault();
              change(null);
            }
          }}
        >
          {ratings.map((rating) => (
            <Radio.Root
              key={rating}
              value={rating}
              aria-label={`${rating} out of ${count}`}
              data-slot="rating-item"
              className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-opposite data-disabled:cursor-default"
              onPointerEnter={(event) => {
                if (!disabled && event.pointerType !== "touch")
                  setPreview(rating);
              }}
              onClick={(event) => {
                if (clearEnabled && selected === rating && !disabled) {
                  event.preventDefault();
                  change(null);
                }
              }}
            >
              {glyph(rating)}
            </Radio.Root>
          ))}
        </RadioGroup>
      )}
      <span
        id={captionId}
        className={caption ? "text-muted-foreground" : "sr-only"}
      >
        {caption}
        {!readOnly && (
          <span className="sr-only">
            {selected === null
              ? `No rating selected. Average rating ${placeholder} out of ${count}.`
              : `Your rating: ${selected} out of ${count}.`}
            {clearEnabled && " Press Delete to clear."}
          </span>
        )}
      </span>
    </div>
  );
}
