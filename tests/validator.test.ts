import { describe, expect, it } from "vitest";
import { validateSeoDTO } from "../src/validator";
import { validDto } from "./fixtures/seo-dto";

describe("validateSeoDTO()", () => {
  it("accepts a valid DTO", () => {
    expect(() => validateSeoDTO(validDto)).not.toThrow();
  });

  it("throws when the title is missing", () => {
    expect(() =>
      validateSeoDTO({
        ...validDto,
        title: "",
      }),
    ).toThrow("SEO Engine: 'title' is required");
  });

  it("throws when the description is missing", () => {
    expect(() =>
      validateSeoDTO({
        ...validDto,
        description: "",
      }),
    ).toThrow("SEO Engine: 'description' is required");
  });
});
