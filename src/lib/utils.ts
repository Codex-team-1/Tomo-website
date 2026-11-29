import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-mobile",
            "display-desktop",
            "h1-mobile",
            "h1-desktop",
            "h2-mobile",
            "h2-desktop",
            "h3-mobile",
            "h3-desktop",
            "h4-mobile",
            "h4-desktop",
            "body-l",
            "body-m",
            "body-s",
            "caption",
            "button",
            "label",
          ],
        },
      ],
    },
  },
});

/** Merge Tailwind utility classes cleanly without custom font-size vs color collisions. */
export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs));
}
