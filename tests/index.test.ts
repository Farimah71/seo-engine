import { describe, expect, it } from "vitest";
import { createSeoEngine, SchemaTypes } from "../src/index.js";

describe("public exports", () => {
  it("exports createSeoEngine", () => {
    expect(createSeoEngine).toBeTypeOf("function");
  });

  it("exports SchemaTypes", () => {
    expect(SchemaTypes).toBeDefined();
  });

  it("creates seo result through public api", () => {
    const engine = createSeoEngine();

    const result = engine.generate({
      title: "Homepage",
    });

    expect(result.title).toBe("Homepage | My App");
  });
});
