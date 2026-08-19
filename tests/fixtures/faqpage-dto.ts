import type { SeoDTO } from "../../src/types.js";

export const faqpageDto: SeoDTO = {
  title: "Frequently Asked Questions",
  description: "Common questions about our product.",
  url: "https://example.com/faq",
  faqs: [
    {
      question: "What is seo-engine?",
      answer: "seo-engine is a lightweight TypeScript SEO metadata generator.",
    },
    {
      question: "How do I install it?",
      answer: "Run `npm install seo-engine`.",
    },
  ],
};
