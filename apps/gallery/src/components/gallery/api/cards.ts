import type * as CardUI from "@ofluent/ui/card";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const cardsApi = {
  components: [
    defineApiComponent<ComponentProps<typeof CardUI.Card>>({
      componentName: "Card",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.CardHeader>>({
      componentName: "CardHeader",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.CardTitle>>({
      componentName: "CardTitle",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.CardDescription>>({
      componentName: "CardDescription",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.CardContent>>({
      componentName: "CardContent",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.CardFooter>>({
      componentName: "CardFooter",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.TileCard>>({
      componentName: "TileCard",
      props: [
        {
          name: "label",
          type: "string",
          description: "Card heading.",
          required: true,
        },
        {
          name: "desc",
          type: "string",
          description: "Description beneath the heading.",
          required: true,
        },
        {
          name: "src",
          type: "string",
          description: "Image path, relative to the public directory.",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "Content used when src is omitted.",
        },
        {
          name: "href",
          type: "string",
          description: "Destination for the card link.",
          defaultValue: '"/demo"',
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.InfoCard>>({
      componentName: "InfoCard",
      props: [
        {
          name: "label",
          type: "string",
          description: "Card heading.",
          required: true,
        },
        {
          name: "desc",
          type: "string",
          description: "Description beside the icon or image.",
          required: true,
        },
        {
          name: "src",
          type: "string",
          description: "Image path, relative to the public directory.",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "Content used when src is omitted.",
        },
        {
          name: "href",
          type: "string",
          description: "Renders the card as a link when supplied.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CardUI.InfoCards>>({
      componentName: "InfoCards",
      props: [
        {
          name: "label",
          type: "string",
          description: "Heading for the card group.",
          required: true,
        },
        {
          name: "cards",
          type: "GalleryCardProps[]",
          description: "Cards rendered in the responsive grid.",
          required: true,
        },
      ],
    }),
  ],
} satisfies ApiReference;
