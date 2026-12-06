"use client";

import { Accordion as Primitive } from "@base-ui/react/accordion";
import { type ComponentProps, type ReactNode, useId } from "react";
import { ChevronDown } from "../icons";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

type SettingsHeaderProps = {
  header: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
};

function SettingsHeader({
  header,
  description,
  icon,
  id,
}: SettingsHeaderProps & { id: string }) {
  return (
    <>
      {icon && (
        <span
          aria-hidden="true"
          className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4"
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 text-start wrap-anywhere">
        <span id={id} className="block text-sm">
          {header}
        </span>
        {description && (
          <span
            id={`${id}-description`}
            className="block text-xs text-muted-foreground"
          >
            {description}
          </span>
        )}
      </span>
    </>
  );
}

type CardBase = SettingsHeaderProps & {
  className?: string;
  disabled?: boolean;
};
export type SettingsCardProps = CardBase &
  (
    | { children?: ReactNode; href?: never; onClick?: never }
    | { children?: never; href: string; onClick?: never }
    | {
        children?: never;
        href?: never;
        onClick: ComponentProps<"button">["onClick"];
      }
  );

const disabledClassName =
  "data-disabled:*:opacity-40 data-disabled:pointer-events-none";
const cardClassName =
  "settings-card @container min-w-0 w-full rounded-sm border border-scheme/30 bg-foreground/5 text-foreground";
const interactiveClassName =
  "outline-none hover:border-transparent hover:bg-foreground/9 [&:active:not(:has([data-slot=settings-expander-header-content]:active))]:border-foreground/5 [&:active:not(:has([data-slot=settings-expander-header-content]:active))]:bg-foreground/6 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2";

/** Use children for controls, or href/onClick for a whole-card action. */
export function SettingsCard({
  header,
  description,
  icon,
  className,
  disabled = false,
  children,
  href,
  onClick,
}: SettingsCardProps) {
  const id = useId();
  const content = (
    <span
      className={clsxLite(
        "flex items-center gap-4 px-4 py-2 @max-md:flex-wrap",
        description ? "min-h-17" : "min-h-12",
      )}
    >
      <SettingsHeader
        header={header}
        description={description}
        icon={icon}
        id={id}
      />
      {children && (
        <span className="flex min-w-0 max-w-full flex-wrap items-center gap-2 @max-md:basis-full">
          {children}
        </span>
      )}
      {(href || onClick) && (
        <SegoeIcon
          aria-hidden="true"
          icon="ChevronRight"
          className="shrink-0 text-xs rtl:rotate-180"
        />
      )}
    </span>
  );
  const classes = cn(
    cardClassName,
    disabledClassName,
    "block",
    (href || onClick) && interactiveClassName,
    className,
  );
  const labels = {
    "aria-labelledby": id,
    "aria-describedby": description ? `${id}-description` : undefined,
  };
  if (href)
    return (
      <a
        {...labels}
        data-slot="settings-card"
        data-disabled={disabled || undefined}
        aria-disabled={disabled || undefined}
        href={disabled ? undefined : href}
        className={classes}
      >
        {content}
      </a>
    );
  if (onClick)
    return (
      <button
        {...labels}
        type="button"
        data-slot="settings-card"
        data-disabled={disabled || undefined}
        disabled={disabled}
        onClick={onClick}
        className={classes}
      >
        {content}
      </button>
    );
  return (
    <fieldset
      {...labels}
      disabled={disabled}
      data-slot="settings-card"
      data-disabled={disabled || undefined}
      aria-disabled={disabled || undefined}
      inert={disabled || undefined}
      className={classes}
    >
      {content}
    </fieldset>
  );
}

export type SettingsPanelRowProps = SettingsCardProps;

export function SettingsPanelRow({
  header,
  description,
  icon,
  children,
  disabled = false,
  className,
  href,
  onClick,
}: SettingsPanelRowProps) {
  const id = useId();
  const Content = href || onClick ? "span" : "div";
  const content = (
    <Content className="flex min-h-13 min-w-0 w-full items-center gap-4 py-2 ps-12 pe-4 @max-md:flex-wrap @max-md:ps-4">
      <SettingsHeader
        header={header}
        description={description}
        icon={icon}
        id={id}
      />
      {children && (
        <span className="flex min-w-0 max-w-full flex-wrap items-center gap-2 @max-md:basis-full">
          {children}
        </span>
      )}
    </Content>
  );
  const classes = cn(
    "block min-w-0 w-full text-foreground",
    disabledClassName,
    (href || onClick) && interactiveClassName,
    className,
  );
  const labels = {
    "aria-labelledby": id,
    "aria-describedby": description ? `${id}-description` : undefined,
  };
  if (href)
    return (
      <a
        {...labels}
        data-slot="settings-panel-row"
        data-disabled={disabled || undefined}
        aria-disabled={disabled || undefined}
        href={disabled ? undefined : href}
        className={classes}
      >
        {content}
      </a>
    );
  if (onClick)
    return (
      <button
        {...labels}
        type="button"
        data-slot="settings-panel-row"
        data-disabled={disabled || undefined}
        disabled={disabled}
        onClick={onClick}
        className={classes}
      >
        {content}
      </button>
    );
  return (
    <fieldset
      {...labels}
      disabled={disabled}
      data-slot="settings-panel-row"
      data-disabled={disabled || undefined}
      aria-disabled={disabled || undefined}
      inert={disabled || undefined}
      className={classes}
    >
      {content}
    </fieldset>
  );
}

export type SettingsExpanderProps = SettingsHeaderProps & {
  children?: ReactNode;
  headerContent?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
};

export function SettingsExpander({
  header,
  description,
  icon,
  children,
  headerContent,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
}: SettingsExpanderProps) {
  const id = useId();
  return (
    <Primitive.Root
      value={open === undefined ? undefined : open ? ["settings"] : []}
      defaultValue={defaultOpen ? ["settings"] : []}
      onValueChange={(value) => onOpenChange?.(value.length > 0)}
      className={cn("@container", className)}
    >
      <Primitive.Item
        value="settings"
        disabled={disabled}
        data-slot="settings-expander"
        className={clsxLite(
          "overflow-hidden text-foreground data-disabled:select-none",
          disabledClassName,
        )}
      >
        <Primitive.Header className="min-w-0">
          <Primitive.Trigger
            render={headerContent ? <div /> : undefined}
            nativeButton={!headerContent}
            aria-labelledby={id}
            aria-describedby={description ? `${id}-description` : undefined}
            onClick={(event) => {
              if (
                event.currentTarget
                  .querySelector(
                    '[data-slot="settings-expander-header-content"]',
                  )
                  ?.contains(event.target as Node)
              ) {
                event.preventBaseUIHandler();
              }
            }}
            className={clsxLite(
              cardClassName,
              interactiveClassName,
              "group flex items-center gap-4 ps-4 pe-2 py-2 text-start aria-expanded:rounded-b-none",
              description ? "min-h-17" : "min-h-12",
            )}
          >
            <SettingsHeader
              header={header}
              description={description}
              icon={icon}
              id={id}
            />
            {headerContent && (
              <span
                data-slot="settings-expander-header-content"
                inert={disabled || undefined}
                className="flex min-w-0 max-w-full flex-wrap items-center gap-2 -mr-2.5"
              >
                {headerContent}
              </span>
            )}
            <span
              aria-hidden="true"
              className="flex size-7.5 shrink-0 items-center justify-center"
            >
              <ChevronDown
                size={12}
                className="transition-transform duration-200 group-data-panel-open:rotate-180"
              />
            </span>
          </Primitive.Trigger>
        </Primitive.Header>
        <Primitive.Panel
          className="fluent-accordion-panel rounded-b-sm overflow-hidden data-starting-style:h-0! data-ending-style:h-0!"
          style={{ height: "var(--accordion-panel-height)" }}
        >
          <div
            data-slot="settings-expander-content"
            inert={disabled || undefined}
            className="fluent-accordion-content *:bg-foreground/5 *:border-x *:not-first:border-t *:last:border-b *:last:rounded-b-sm *:border-scheme/30!"
          >
            {children}
          </div>
        </Primitive.Panel>
      </Primitive.Item>
    </Primitive.Root>
  );
}

export type SettingsGroupProps = ComponentProps<"section"> & {
  header: ReactNode;
  description?: ReactNode;
};
export function SettingsGroup({
  header,
  description,
  children,
  className,
  ...props
}: SettingsGroupProps) {
  const id = useId();
  return (
    <section
      {...props}
      aria-labelledby={id}
      className={cn("space-y-2", className)}
    >
      <h2 id={id} className="text-sm font-semibold">
        {header}
      </h2>
      {description && (
        <p className="mb-4 text-xs text-muted-foreground">{description}</p>
      )}
      {children}
    </section>
  );
}
