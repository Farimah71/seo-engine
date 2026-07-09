import { describe, expect, it } from "vitest";
import { createSeoEngineError, ERROR_CODES } from "../src/errors";

describe("createSeoEngineError", () => {
  it("creates a seo engine error object", () => {
    const error = createSeoEngineError(
      "SEO title is required",
      "INVALID_INPUT",
    );

    expect(error).toEqual({
      name: "SeoEngineError",
      message: "SEO title is required",
      code: ERROR_CODES.INVALID_INPUT,
    });
  });

  it("creates different error codes", () => {
    const error = createSeoEngineError("Schema is invalid", "INVALID_SCHEMA");

    expect(error.code).toBe(ERROR_CODES.INVALID_SCHEMA);
  });

  it("keeps the error message unchanged", () => {
    const message = "Generation failed unexpectedly";

    const error = createSeoEngineError(message, "GENERATION_FAILED");

    expect(error.message).toBe(message);
  });
});
