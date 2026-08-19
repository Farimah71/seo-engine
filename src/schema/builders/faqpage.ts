import type { SeoDTO } from "../../types.js";

export const buildFaqPageSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",

  mainEntity: (dto.faqs ?? []).map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});
