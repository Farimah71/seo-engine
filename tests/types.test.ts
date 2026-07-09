import { describe, expect, it } from "vitest";
import type {
  SeoDTO,
  SeoEngineConfig,
  SeoPlugin,
  SeoResult,
} from "../src/types.js";

describe("type contracts", () => {
  it("supports valid seo types", () => {
    const dto: SeoDTO = {
      title: "Homepage",
      description: "Description",
    };

    const config: SeoEngineConfig = {
      siteName: "My App",
      twitterCard: "summary_large_image",
    };

    const plugin: SeoPlugin = {
      name: "test-plugin",

      beforeGenerate: (input) => input,
    };

    const result: SeoResult = {
      title: "Homepage | My App",
      meta: {
        description: "Description",
      },
      link: {
        canonical: "https://example.com",
      },
      openGraph: {},
      twitter: {},
    };

    expect(dto.title).toBe("Homepage");
    expect(config.siteName).toBe("My App");
    expect(plugin.name).toBe("test-plugin");
    expect(result.title).toBe("Homepage | My App");
  });
});
