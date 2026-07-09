import { describe, expect, it } from "vitest";
import { validateSeoDTO } from "./../src/validator";
import { validDto } from "./fixtures/seo-dto";
import type { SeoDTO } from "../src/types";

describe("validateSeoDTO", () => {
  it("returns true for valid seo dto", () => {
    expect(validateSeoDTO(validDto)).toBe(true);
  });

  it("throws when seo dto is missing", () => {
    expect(() => validateSeoDTO(undefined as unknown as SeoDTO)).toThrow(
      "SEO input is required",
    );
  });

  it("throws when title is missing", () => {
    const dto = {
      description: "Test description",
    } satisfies Partial<SeoDTO>;

    expect(() => validateSeoDTO(dto as SeoDTO)).toThrow(
      "SEO title is required",
    );
  });

  it("throws when title is empty", () => {
    const dto = {
      title: "   ",
      description: "Test description",
    };

    expect(() => validateSeoDTO(dto)).toThrow("SEO title is required");
  });

  it("allows missing optional seo fields", () => {
    const dto = {
      title: "Test title",
      description: "Test description",
    };

    expect(validateSeoDTO(dto)).toBe(true);
  });
});
