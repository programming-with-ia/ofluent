//! remove all not-data-disabled:* if possible only
export const checkboxRadioControlClassNames =
  "bg-scheme/8 relative inline-flex size-5 shrink-0 items-center justify-center border outline-none data-checked:bg-primary data-disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-opposite focus-visible:outline-offset-2";

export const dropdownMenuItemBaseClassNames =
  "fluent-menu-item relative flex items-center gap-3 text-[14px] outline-none cursor-default data-disabled:opacity-40 min-h-8 rounded-sm py-1.5 select-none data-highlighted:not-data-disabled:bg-foreground/6 active:not-data-disabled:bg-foreground/4 active:not-data-disabled:text-foreground/80 data-selected:bg-foreground/[6.5%] data-checked:bg-foreground/[6.5%]";

export const listItemBaseClassNames =
  "ofluent-indicator relative cursor-default rounded text-sm outline-none select-none data-disabled:opacity-40 hover:not-data-disabled:not-aria-selected:bg-foreground/5 data-highlighted:not-data-disabled:not-aria-selected:bg-foreground/5 active:not-data-disabled:bg-foreground/4 active:not-data-disabled:text-foreground/80 aria-selected:bg-foreground/8 aria-selected:hover:bg-foreground/4 aria-selected:active:not-data-disabled:bg-foreground/6 aria-selected:active:before:scale-y-75";

export const dropdownMenuPopupBaseClassNames =
  "isolate border rounded-lg bg-popover text-popover-foreground p-1 outline-none border-scheme/25 opacity-100 data-starting-style:opacity-0 data-ending-style:opacity-0";

export const lineEditRootClassNames =
  "line-edit relative inline-flex h-8.5 items-center justify-center gap-1 overflow-hidden border border-border border-foreground/6 border-b-foreground/50 rounded-sm py-1 px-0 text-[14px] focus-within:border-b-primary bg-foreground/6 hover:bg-foreground/8 has-focus-visible:bg-foreground/2";

export const lineEditInputClassNames =
  "placeholder:text-muted-foreground size-full min-w-0 rounded-sm pl-2.5 bg-transparent outline-none only:pr-2.5 disabled:cursor-not-allowed disabled:opacity-50";

export const lineEditActionClassNames =
  "line-edit-action inline-flex h-6 min-w-7.5 max-w-7.5 items-center justify-center rounded-sm py-0.75 px-2 bg-transparent text-foreground/60 text-[12px] hover:bg-foreground/10 active:opacity-80";
