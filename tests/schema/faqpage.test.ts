import { describe, expect, it } from "vitest";
import { buildFaqPageSchema } from "../../src/schema/builders/faqpage.js";
import { faqpageDto } from "../fixtures/faqpage-dto.js";

describe("buildFaqPageSchema()", () => {
  it("builds the FAQPage schema type", () => {
    const schema = buildFaqPageSchema(faqpageDto);

    expect(schema).toMatchObject({
      "@context": "https://schema.org",
      "@type": "FAQPage",
    });
  });

  it("maps each FAQ to a Question with an accepted Answer", () => {
    const schema = buildFaqPageSchema(faqpageDto);

    expect(schema.mainEntity).toEqual([
      {
        "@type": "Question",
        name: "What is seo-engine?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "seo-engine is a lightweight TypeScript SEO metadata generator.",
        },
      },
      {
        "@type": "Question",
        name: "How do I install it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Run `npm install seo-engine`.",
        },
      },
    ]);
  });

  it("returns an empty mainEntity when no FAQs are provided", () => {
    const schema = buildFaqPageSchema({ title: "FAQ" });

    expect(schema.mainEntity).toEqual([]);
  });
});
