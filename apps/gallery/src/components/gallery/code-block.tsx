"use client";
import { Button } from "@ofluent/ui/button";
import { Check, Copy } from "@ofluent/ui/icons";
import { clsxLite } from "@ofluent/ui/lib/utils";
import { useEffect, useRef, useState } from "react";

export function CopyCodeButton({
  code,
  className,
}: {
  code: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <>
      <Button
        data-slot="copy-button"
        variant="subtle"
        size="icon"
        className={clsxLite("-mr-2 ml-auto size-7 p-1", className)}
        aria-label={copied ? "Copied code" : "Copy code"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setError(false);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 2000);
          } catch {
            setError(true);
          }
        }}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
      {error && (
        <output className="text-xs">
          Select the code to copy it manually.
        </output>
      )}
    </>
  );
}
export function CodeBlock({
  code,
  copy = true,
  highlighted,
}: {
  code: string;
  copy?: boolean;
  highlighted?: string;
}) {
  return (
    <div className="relative min-w-0">
      {copy && (
        <CopyCodeButton code={code} className="absolute top-1 right-2" />
      )}
      {highlighted ? (
        <div
          className="reference-code-block"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki generates escaped markup from checked-in source at documentation generation time.
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      ) : (
        <pre
          className={clsxLite(
            "no-scrollbar overflow-x-auto px-4 font-mono text-sm leading-5",
            copy && "py-4 pr-12",
          )}
        >
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
