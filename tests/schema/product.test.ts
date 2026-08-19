import { describe, expect, it } from "vitest";
import { buildProductSchema } from "../../src/schema/builders/product.js";
import { productDto } from "../fixtures/product-dto.js";

describe("buildProductSchema()", () => {
  it("builds the Product schema type", () => {
    const schema = buildProductSchema(productDto);

    expect(schema).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Pro Widget",
      description: "A professional-grade widget for all your needs.",
      image: "https://example.com/products/pro-widget.png",
    });
  });

  it("maps brand, sku and mpn", () => {
    const schema = buildProductSchema(productDto);

    expect(schema.brand).toEqual({
      "@type": "Brand",
      name: "Acme",
    });
    expect(schema.sku).toBe("WIDG-001");
    expect(schema.mpn).toBe("M-P-N-001");
  });

  it("builds the offers object", () => {
    const schema = buildProductSchema(productDto);

    expect(schema.offers).toEqual({
      "@type": "Offer",
      price: "29.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://example.com/products/pro-widget",
    });
  });

  it("builds the aggregateRating", () => {
    const schema = buildProductSchema(productDto);

    expect(schema.aggregateRating).toEqual({
      "@type": "AggregateRating",
      ratingValue: "4.5",
      bestRating: "5",
      worstRating: "1",
    });
  });

  it("maps each review to a Review with an optional author", () => {
    const schema = buildProductSchema(productDto);

    expect(schema.review).toEqual([
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Jane Doe",
        },
        reviewBody: "Great widget, highly recommend!",
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "John Smith",
        },
        reviewBody: "Works as expected.",
      },
    ]);
  });

  it("omits optional sections when absent", () => {
    const schema = buildProductSchema({ title: "Minimal" });

    expect(schema.brand).toBeUndefined();
    expect(schema.offers).toBeUndefined();
    expect(schema.aggregateRating).toBeUndefined();
    expect(schema.review).toBeUndefined();
  });
});
