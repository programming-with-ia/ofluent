import type * as RatingControlUI from "@ofluent/ui/rating-control";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const ratingControlApi = {
  components: [
    defineApiComponent<ComponentProps<typeof RatingControlUI.RatingControl>>({
      componentName: "RatingControl",
      props: [
        {
          name: "label",
          type: "string",
          description: "Accessible name for the rating.",
          required: true,
        },
        {
          name: "value",
          type: "number | null",
          description: "Controls the rating. Null means unrated.",
        },
        {
          name: "defaultValue",
          type: "number | null",
          description: "Initial rating when uncontrolled.",
          defaultValue: "null",
        },
        {
          name: "onValueChange",
          type: "(value: number | null) => void",
          description: "Runs when the user sets or clears the rating.",
        },
        {
          name: "placeholderValue",
          type: "number",
          description: "Displays an average rating when there is no selection.",
          defaultValue: "0",
        },
        {
          name: "maxRating",
          type: "number",
          description: "Maximum rating and number of icons.",
          defaultValue: "5",
        },
        {
          name: "clearEnabled",
          type: "boolean",
          description: "Allows the selected rating to be cleared.",
          defaultValue: "true",
        },
        {
          name: "readOnly",
          type: "boolean",
          description:
            "Prevents changes and preserves fractional ratings for display.",
          defaultValue: "false",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "caption",
          type: "ReactNode",
          description: "Supporting text beside the stars.",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "Icon for an unfilled star.",
          defaultValue: "FavoriteStar icon",
        },
        {
          name: "filledIcon",
          type: "ReactNode",
          description: "Icon for a filled star.",
          defaultValue: "FavoriteStarFill icon",
        },
        {
          name: "name",
          type: "string",
          description: "Field name for form submission.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
