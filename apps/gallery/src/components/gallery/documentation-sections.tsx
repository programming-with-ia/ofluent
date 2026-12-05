"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@ofluent/ui/accordion";
import { Button } from "@ofluent/ui/button";
import { Copy } from "@ofluent/ui/icons";
import { ScrollArea } from "@ofluent/ui/scroll-area";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { Pivot, Tabs, TabsContent } from "@ofluent/ui/tabs";
import Link from "next/link";
import { CodeBlock, CopyCodeButton } from "./code-block";

export function InstallationPrompt({ prompt }: { prompt: string }) {
  return (
    <Accordion defaultValue={["prompt"]}>
      <AccordionItem value="prompt">
        <div className="relative">
          <AccordionTrigger disabled className="pr-14">
            <span className="inline-flex items-center gap-2">
              <SegoeIcon icon="CommandPrompt" className="text-[17px]" />
              Copy into your coding agent
            </span>
          </AccordionTrigger>
          <div className="absolute inset-y-0 right-4 flex items-center">
            <CopyCodeButton code={prompt} />
          </div>
        </div>
        <AccordionContent className="p-0">
          <ScrollArea
            viewportClassName="h-auto max-h-[36rem] px-4.5 pt-2 pb-4.5"
            viewportProps={{ "aria-label": "Installation prompt" }}
          >
            <pre className="pr-4 font-mono text-sm leading-5 whitespace-pre-wrap wrap-anywhere">
              <code>{prompt}</code>
            </pre>
          </ScrollArea>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function InstallationSection({
  dependency = "@base-ui/react",
}: {
  dependency?: string;
}) {
  const managers = [
    { name: "pnpm", command: `pnpm add ${dependency}` },
    { name: "npm", command: `npm install ${dependency}` },
    { name: "yarn", command: `yarn add ${dependency}` },
    { name: "bun", command: `bun add ${dependency}` },
  ];
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between gap-3 pb-3">
        <h2 className="text-lg font-medium">Installation</h2>
        <Button
          variant="secondary"
          nativeButton={false}
          render={<Link href="/demo/installation#installation-prompt" />}
        >
          <Copy aria-hidden="true" />
          Copy prompt
        </Button>
      </div>
      <Tabs defaultValue="cli">
        <Pivot.TabsList className="h-fit pb-1">
          <Pivot.TabsTrigger value="cli" className="pt-0 tracking-wider">
            CLI
          </Pivot.TabsTrigger>
          <Pivot.TabsTrigger value="manual" className="pt-0" disabled>
            Manual
          </Pivot.TabsTrigger>
        </Pivot.TabsList>
        <TabsContent value="cli">
          <Accordion defaultValue={["command"]}>
            <AccordionItem value="command">
              <AccordionTrigger>
                <span className="inline-flex items-center gap-2">
                  <SegoeIcon icon="CommandPrompt" className="text-[17px]" />
                  Command
                </span>
              </AccordionTrigger>
              <AccordionContent className="p-0">
                <div className="px-4.5 pt-2 pb-4.5">
                  <Tabs defaultValue="pnpm">
                    <Pivot.TabsList className="pb-2">
                      {managers.map((manager) => (
                        <Pivot.TabsTrigger
                          key={manager.name}
                          value={manager.name}
                        >
                          {manager.name}
                        </Pivot.TabsTrigger>
                      ))}
                    </Pivot.TabsList>
                    {managers.map((manager) => (
                      <TabsContent key={manager.name} value={manager.name}>
                        <CodeBlock code={manager.command} copy={false} />
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>
      </Tabs>
    </section>
  );
}
export function UsageSection({
  imports,
  usage,
}: {
  imports: string;
  usage: string;
}) {
  return (
    <section className="mt-10" id="usage">
      <h2 className="pb-3 text-lg font-medium">Usage</h2>
      <Accordion defaultValue={["imports", "use"]} className="space-y-2">
        {[
          { value: "imports", title: "Imports", code: imports },
          { value: "use", title: "Use", code: usage },
        ].map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger disabled>{item.title}</AccordionTrigger>
            <AccordionContent className="p-0">
              <div className="px-4.5 pt-2 pb-4.5 text-sm whitespace-pre-wrap">
                {item.code}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
