import { describe, expect, it } from "vitest";
import { renderMetaTags } from "../src/renderer";
import type { SeoResult } from "../src/types";

const seoResult: SeoResult = {
  title: "Home | My App",

  meta: {
    description: "Welcome to my website.",
  },

  link: {
    canonical: "https://example.com",
  },

  openGraph: {
    "og:title": "Home",
    "og:description": "Welcome to my website.",
  },

  twitter: {
    "twitter:card": "summary_large_image",
  },
};

describe("renderMetaTags()", () => {
  it("renders the title tag", () => {
    const html = renderMetaTags(seoResult);

    expect(html).toContain("<title>Home | My App</title>");
  });

  it("renders meta tags", () => {
    const html = renderMetaTags(seoResult);

    expect(html).toContain(
      '<meta name="description" content="Welcome to my website." />',
    );
  });

  it("renders canonical links", () => {
    const html = renderMetaTags(seoResult);

    expect(html).toContain(
      '<link rel="canonical" href="https://example.com" />',
    );
  });

  it("renders Open Graph tags", () => {
    const html = renderMetaTags(seoResult);

    expect(html).toContain('<meta property="og:title" content="Home" />');
    expect(html).toContain(
      '<meta property="og:description" content="Welcome to my website." />',
    );
  });

  it("renders Twitter tags", () => {
    const html = renderMetaTags(seoResult);

    expect(html).toContain(
      '<meta name="twitter:card" content="summary_large_image" />',
    );
  });

  it("renders JSON-LD when structured data is provided", () => {
    const html = renderMetaTags({
      ...seoResult,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebPage",
      },
    });

    expect(html).toContain('<script type="application/ld+json">');

    expect(html).toContain('"@context":"https://schema.org"');
    expect(html).toContain('"@type":"WebPage"');
  });

  it("does not render JSON-LD when structured data is not provided", () => {
    const html = renderMetaTags(seoResult);

    expect(html).not.toContain('<script type="application/ld+json">');
  });
});
