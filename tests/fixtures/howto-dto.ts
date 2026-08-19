import type { SeoDTO } from "../../src/types.js";

export const howtoDto: SeoDTO = {
  title: "How to Change a Tire",
  description: "A step-by-step guide to changing a tire.",
  url: "https://example.com/guides/change-tire",
  image: "https://example.com/guides/change-tire.png",
  totalTime: "PT30M",
  estimatedCost: {
    currency: "USD",
    value: "15.00",
  },
  supply: ["Spare tire", "Lug wrench"],
  tool: ["Jack", "Wheel chocks"],
  steps: [
    {
      name: "Prepare",
      text: "Park on a flat surface and engage the parking brake.",
    },
    {
      text: "Remove the flat tire and replace it with the spare.",
    },
    {
      name: "Finish",
      text: "Tighten all lug nuts and lower the vehicle.",
    },
  ],
};
