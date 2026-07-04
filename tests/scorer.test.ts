import { describe, expect, it } from "vitest";
import { scoreSeo } from "../src/scorer";
import { validDto } from "./fixtures/seo-dto";

describe("scoreSeo()", () => {
  it("returns a perfect score for a complete DTO", () => {
    const result = scoreSeo(validDto);

    expect(result).toEqual({
      score: 100,
      issues: [],
      grade: "A ⭐⭐⭐⭐⭐",
    });
  });

  it("deducts points when the title is missing", () => {
    const result = scoreSeo({
      ...validDto,
      title: "",
    });

    expect(result.score).toBe(60);
    expect(result.issues).toContain("Missing title");
    expect(result.grade).toBe("D ⭐⭐");
  });

  it("deducts points when the description is missing", () => {
    const result = scoreSeo({
      ...validDto,
      description: "",
    });

    expect(result.score).toBe(60);
    expect(result.issues).toContain("Missing description");
    expect(result.grade).toBe("D ⭐⭐");
  });

  it("deducts points when the canonical URL is missing", () => {
    const result = scoreSeo({
      ...validDto,
      url: undefined,
    });

    expect(result.score).toBe(75);
    expect(result.issues).toContain("Missing canonical URL");
    expect(result.grade).toBe("C ⭐⭐⭐");
  });

  it("deducts points when the image is missing", () => {
    const result = scoreSeo({
      ...validDto,
      image: undefined,
    });

    expect(result.score).toBe(75);
    expect(result.issues).toContain("Missing og:image");
    expect(result.grade).toBe("C ⭐⭐⭐");
  });

  it("returns the lowest grade when all SEO fields are missing", () => {
    const result = scoreSeo({
      title: "",
      description: "",
    });

    expect(result).toEqual({
      score: 0,
      issues: [
        "Missing title",
        "Missing description",
        "Missing canonical URL",
        "Missing og:image",
      ],
      grade: "F ⭐",
    });
  });
});
