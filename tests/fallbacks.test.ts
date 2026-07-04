import { describe, expect, it } from "vitest";
import { applyFallbacks } from "../src/fallbacks";
import { validDto } from "./fixtures/seo-dto";

describe("applyFallbacks()", () => {
  it("returns the original DTO when optional fields are provided", () => {
    expect(applyFallbacks(validDto)).toEqual(validDto);
  });

  it("defaults the URL to an empty string", () => {
    const result = applyFallbacks({
      ...validDto,
      url: undefined,
    });

    expect(result.url).toBe("");
  });

  it("defaults the image to an empty string", () => {
    const result = applyFallbacks({
      ...validDto,
      image: undefined,
    });

    expect(result.image).toBe("");
  });

  it("defaults both URL and image to empty strings", () => {
    const result = applyFallbacks({
      ...validDto,
      url: undefined,
      image: undefined,
    });

    expect(result.url).toBe("");
    expect(result.image).toBe("");
  });
});
