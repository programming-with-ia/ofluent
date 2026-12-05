"use client";

import { Button } from "@ofluent/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTrigger,
} from "@ofluent/ui/popover";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { useState } from "react";
import type { ApiProp, ApiReference } from "./api/types";

function PropInfo({
  componentName,
  prop,
}: {
  componentName: string;
  prop: ApiProp;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Popover
      open={open}
      onOpenChange={(next, details) => {
        // Focusing the icon opens it before the pointer's click arrives.
        if (!next && details.reason === "trigger-press") return;
        setOpen(next);
      }}
    >
      <PopoverTrigger
        openOnHover
        onFocus={() => setOpen(true)}
        aria-label={`About ${componentName}.${prop.name}`}
        render={
          <Button
            className="py-1.5 px-1.5 text-muted-foreground"
            variant={"ghost"}
            size={"icon"}
          />
        }
      >
        <SegoeIcon icon="Info" aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent
        initialFocus={false}
        finalFocus={false}
        className="max-w-[min(24rem,calc(100vw-2rem))]"
      >
        <PopoverDescription className="text-sm leading-6">
          {prop.description}
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}

export function ApiReferenceSection({
  reference,
}: {
  reference: ApiReference;
}) {
  return (
    <section
      id="api-reference"
      aria-labelledby="api-reference-heading"
      className="mt-8 scroll-mt-36"
    >
      <h2 id="api-reference-heading" className="text-xl font-medium">
        API reference
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Selected props and defaults for the public components. Open an info icon
        for details.
      </p>
      {reference.components.map((component) => {
        const baseUiUrl =
          component.baseUiUrl === null
            ? undefined
            : (component.baseUiUrl ?? reference.baseUiUrl);
        return (
          <section
            key={component.componentName}
            aria-label={`${component.componentName} API`}
            className="mt-6 min-w-0 group/sec"
          >
            <div className="flex items-center gap-3 pb-3">
              <h3 className="text-base font-medium">
                {component.componentName}
              </h3>
              {baseUiUrl && (
                <a
                  href={baseUiUrl}
                  target="_blank"
                  rel="noreferrer"
                  title="Base UI documentation"
                  className="extend-hit-area ml-auto inline-flex size-fit items-center justify-center rounded-sm text-foreground/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring opacity-0 group-hover/sec:opacity-100 focus-visible:opacity-100 transition-opacity"
                >
                  <span className="sr-only">Base UI documentation</span>
                  <svg
                    width="12.75"
                    height="18"
                    viewBox="0 0 17 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="size-4"
                  >
                    <path d="M9.5001 7.01537C9.2245 6.99837 9 7.22385 9 7.49999V23C13.4183 23 17 19.4183 17 15C17 10.7497 13.6854 7.27351 9.5001 7.01537Z" />
                    <path d="M8 9.8V12V23C3.58172 23 0 19.0601 0 14.2V12V1C4.41828 1 8 4.93989 8 9.8Z" />
                  </svg>
                </a>
              )}
            </div>
            {component.description && (
              <p className="mb-3 text-sm text-muted-foreground">
                {component.description}
              </p>
            )}
            {component.props.length > 0 ? (
              <div className="overflow-x-auto rounded-lg border border-scheme/15">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">
                    {component.componentName} props
                  </caption>
                  <thead className="bg-foreground/4 border-b border-scheme/15">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-2 font-medium align-top"
                      >
                        <span className="inline-flex h-6 items-center">
                          Prop
                        </span>
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-2 font-medium align-top"
                      >
                        <span className="inline-flex h-6 items-center">
                          Type
                        </span>
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-2 font-medium align-top"
                      >
                        <span className="inline-flex h-6 items-center">
                          Default
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {component.props.map((prop) => (
                      <tr key={prop.name} className="even:bg-foreground/2">
                        <th
                          scope="row"
                          className="px-4 py-2 font-normal align-top"
                        >
                          <span className="inline-flex items-center gap-1 whitespace-nowrap">
                            <code
                              title={
                                (prop.required ? "Required: " : "") +
                                prop.description
                              }
                            >
                              {prop.name}
                            </code>
                            {prop.required && (
                              <span
                                title="Required"
                                className="text-destructive -mt-1 -ml-1"
                              >
                                *
                              </span>
                            )}
                            <PropInfo
                              componentName={component.componentName}
                              prop={prop}
                            />
                          </span>
                        </th>
                        <td className="min-w-40 max-w-sm px-4 py-2 align-top">
                          <code className="whitespace-pre-wrap wrap-anywhere">
                            {prop.type}
                          </code>
                        </td>
                        <td className="max-w-56 px-4 py-2 align-top">
                          <code className="whitespace-pre-wrap wrap-anywhere">
                            {prop.defaultValue ?? "—"}
                          </code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No additional props to document for this part.
              </p>
            )}
          </section>
        );
      })}
    </section>
  );
}
