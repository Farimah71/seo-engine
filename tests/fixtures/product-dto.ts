import type { SeoDTO } from "../../src/types.js";

export const productDto: SeoDTO = {
  title: "Pro Widget",
  description: "A professional-grade widget for all your needs.",
  url: "https://example.com/products/pro-widget",
  image: "https://example.com/products/pro-widget.png",
  brand: "Acme",
  sku: "WIDG-001",
  mpn: "M-P-N-001",
  offers: {
    price: "29.99",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: "https://example.com/products/pro-widget",
  },
  rating: {
    value: "4.5",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      author: "Jane Doe",
      reviewBody: "Great widget, highly recommend!",
    },
    {
      author: "John Smith",
      reviewBody: "Works as expected.",
    },
  ],
};
