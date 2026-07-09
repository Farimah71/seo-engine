import { describe, expect, it } from "vitest";
import { createSeoEngine, SchemaTypes } from "../src";
import { validDto } from "./fixtures/seo-dto";

describe("createSeoEngine()", () => {
  describe("generated output", () => {
    it("generates the page title", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.title).toBe("Home | My App");
    });

    it("generates the meta description", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.meta).toEqual({
        description: "Welcome to my website.",
      });
    });

    it("generates the canonical link", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.link).toEqual({
        canonical: "https://example.com",
      });
    });

    it("generates Open Graph tags", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.openGraph).toEqual({
        "og:title": "Home",
        "og:description": "Welcome to my website.",
        "og:url": "https://example.com",
        "og:site_name": "My App",
        "og:locale": "en_US",
        "og:image": "https://example.com/image.png",
      });
    });

    it("generates Twitter tags", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.twitter).toEqual({
        "twitter:card": "summary_large_image",
        "twitter:title": "Home",
        "twitter:description": "Welcome to my website.",
        "twitter:image": "https://example.com/image.png",
      });
    });

    it("generates HTML output", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.html).toContain("<title>Home | My App</title>");
      expect(result.html).toContain(
        '<meta name="description" content="Welcome to my website."',
      );
    });
  });

  describe("configuration", () => {
    describe("default values", () => {
      it("uses the default site name", () => {
        const result = createSeoEngine().generate(validDto);

        expect(result.title).toBe("Home | My App");
        expect(result.openGraph["og:site_name"]).toBe("My App");
      });

      it("uses the default locale", () => {
        const result = createSeoEngine().generate(validDto);

        expect(result.openGraph["og:locale"]).toBe("en_US");
      });

      it("uses the default Twitter card", () => {
        const result = createSeoEngine().generate(validDto);

        expect(result.twitter["twitter:card"]).toBe("summary_large_image");
      });
    });

    describe("custom values", () => {
      it("uses a custom site name", () => {
        const engine = createSeoEngine({
          siteName: "SEO Engine",
        });

        const result = engine.generate(validDto);

        expect(result.title).toBe("Home | SEO Engine");
        expect(result.openGraph["og:site_name"]).toBe("SEO Engine");
      });

      it("uses a custom locale", () => {
        const engine = createSeoEngine({
          locale: "fr_FR",
        });

        const result = engine.generate(validDto);

        expect(result.openGraph["og:locale"]).toBe("fr_FR");
      });

      it("uses a custom Twitter card", () => {
        const engine = createSeoEngine({
          twitterCard: "summary",
        });

        const result = engine.generate(validDto);

        expect(result.twitter["twitter:card"]).toBe("summary");
      });

      it("supports overriding multiple configuration values", () => {
        const engine = createSeoEngine({
          siteName: "SEO Engine",
          locale: "fr_FR",
          twitterCard: "summary",
        });

        const result = engine.generate(validDto);

        expect(result.title).toBe("Home | SEO Engine");
        expect(result.openGraph["og:site_name"]).toBe("SEO Engine");
        expect(result.openGraph["og:locale"]).toBe("fr_FR");
        expect(result.twitter["twitter:card"]).toBe("summary");
      });
    });
  });

  describe("validation", () => {
    it("throws when title is missing", () => {
      const engine = createSeoEngine();

      expect(() =>
        engine.generate({
          ...validDto,
          title: "",
        }),
      ).toThrow("SEO title is required");
    });

    it("allows missing description", () => {
      const engine = createSeoEngine();

      expect(() =>
        engine.generate({
          ...validDto,
          description: undefined,
        }),
      ).not.toThrow();
    });

    it("allows empty description", () => {
      const engine = createSeoEngine();

      expect(() =>
        engine.generate({
          ...validDto,
          description: "",
        }),
      ).not.toThrow();
    });
  });

  describe("plugins", () => {
    it("applies a beforeGenerate plugin", () => {
      const engine = createSeoEngine({
        plugins: [
          {
            name: "title-plugin",
            beforeGenerate(dto) {
              return {
                ...dto,
                title: "Modified",
              };
            },
          },
        ],
      });

      const result = engine.generate(validDto);

      expect(result.title).toBe("Modified | My App");
      expect(result.openGraph["og:title"]).toBe("Modified");
      expect(result.twitter["twitter:title"]).toBe("Modified");
    });

    it("applies an afterGenerate plugin", () => {
      const engine = createSeoEngine({
        plugins: [
          {
            name: "meta-plugin",
            afterGenerate(result) {
              return {
                ...result,
                meta: {
                  ...result.meta,
                  robots: "index,follow",
                },
              };
            },
          },
        ],
      });

      const result = engine.generate(validDto);

      expect(result.meta).toEqual({
        description: "Welcome to my website.",
        robots: "index,follow",
      });
    });

    it("executes plugins in priority order", () => {
      const order: string[] = [];

      const engine = createSeoEngine({
        plugins: [
          {
            name: "second",
            priority: 2,
            beforeGenerate(dto) {
              order.push("second");
              return dto;
            },
          },
          {
            name: "first",
            priority: 1,
            beforeGenerate(dto) {
              order.push("first");
              return dto;
            },
          },
        ],
      });

      engine.generate(validDto);

      expect(order).toEqual(["first", "second"]);
    });

    it("supports multiple plugins", () => {
      const engine = createSeoEngine({
        plugins: [
          {
            name: "before",
            beforeGenerate(dto) {
              return {
                ...dto,
                title: "Modified",
              };
            },
          },
          {
            name: "after",
            afterGenerate(result) {
              return {
                ...result,
                meta: {
                  ...result.meta,
                  robots: "index",
                },
              };
            },
          },
        ],
      });

      const result = engine.generate(validDto);

      expect(result.title).toBe("Modified | My App");
      expect(result.meta.robots).toBe("index");
    });
  });

  describe("debug mode", () => {
    it("does not include an SEO score by default", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.seoScore).toBeUndefined();
    });

    it("includes an SEO score when debug mode is enabled", () => {
      const engine = createSeoEngine({
        debug: true,
      });

      const result = engine.generate(validDto);

      expect(result.seoScore).toBeDefined();
    });

    it("returns the SEO score structure", () => {
      const engine = createSeoEngine({
        debug: true,
      });

      const result = engine.generate(validDto);

      expect(result.seoScore).toMatchObject({
        score: expect.any(Number),
        grade: expect.any(String),
        issues: expect.any(Array),
      });
    });
  });

  describe("structured data", () => {
    it("generates the default WebPage schema", () => {
      const result = createSeoEngine().generate(validDto);

      expect(result.structuredData).toBeDefined();

      expect(result.structuredData).toMatchObject({
        "@type": "WebPage",
      });
    });

    it("generates the selected schema type", () => {
      const engine = createSeoEngine({
        schemaType: SchemaTypes.Article,
      });

      const result = engine.generate(validDto);

      expect(result.structuredData).toMatchObject({
        "@type": "Article",
      });
    });

    it("uses a custom schema builder", () => {
      const engine = createSeoEngine({
        schemaBuilder: () => ({
          "@type": "CustomSchema",
        }),
      });

      const result = engine.generate(validDto);

      expect(result.structuredData).toEqual({
        "@type": "CustomSchema",
      });
    });
  });
});
