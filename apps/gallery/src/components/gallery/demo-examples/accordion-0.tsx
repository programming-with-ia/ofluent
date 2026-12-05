"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@ofluent/ui/accordion";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  return (
    <Showcase.PreviewMain>
      <Accordion className="w-full space-y-2">
        <AccordionItem value="details">
          <AccordionTrigger>Details</AccordionTrigger>
          <AccordionContent>
            Additional information appears here. Use Enter or Space to expand
            and collapse this panel.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="more">
          <AccordionTrigger>More information</AccordionTrigger>
          <AccordionContent>
            Each panel can be expanded independently.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Showcase.PreviewMain>
  );
}
