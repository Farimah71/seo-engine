import { describe, expect, it } from "vitest";
import { buildHowToSchema } from "../../src/schema/builders/howto.js";
import { howtoDto } from "../fixtures/howto-dto.js";

describe("buildHowToSchema()", () => {
  it("builds the HowTo schema type", () => {
    const schema = buildHowToSchema(howtoDto);

    expect(schema).toMatchObject({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to Change a Tire",
      description: "A step-by-step guide to changing a tire.",
      image: "https://example.com/guides/change-tire.png",
    });
  });

  it("includes totalTime and estimatedCost", () => {
    const schema = buildHowToSchema(howtoDto);

    expect(schema.totalTime).toBe("PT30M");
    expect(schema.estimatedCost).toEqual({
      "@type": "MonetaryAmount",
      currency: "USD",
      value: "15.00",
    });
  });

  it("maps supplies and tools", () => {
    const schema = buildHowToSchema(howtoDto);

    expect(schema.supply).toEqual([
      { "@type": "HowToSupply", name: "Spare tire" },
      { "@type": "HowToSupply", name: "Lug wrench" },
    ]);
    expect(schema.tool).toEqual([
      { "@type": "HowToTool", name: "Jack" },
      { "@type": "HowToTool", name: "Wheel chocks" },
    ]);
  });

  it("maps steps with a 1-based position", () => {
    const schema = buildHowToSchema(howtoDto);

    expect(schema.step).toEqual([
      {
        "@type": "HowToStep",
        position: 1,
        text: "Park on a flat surface and engage the parking brake.",
        name: "Prepare",
      },
      {
        "@type": "HowToStep",
        position: 2,
        text: "Remove the flat tire and replace it with the spare.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        text: "Tighten all lug nuts and lower the vehicle.",
        name: "Finish",
      },
    ]);
  });

  it("omits optional sections when absent", () => {
    const schema = buildHowToSchema({ title: "Minimal" });

    expect(schema.totalTime).toBeUndefined();
    expect(schema.estimatedCost).toBeUndefined();
    expect(schema.supply).toBeUndefined();
    expect(schema.tool).toBeUndefined();
    expect(schema.step).toBeUndefined();
  });
});
