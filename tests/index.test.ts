import { describe, expect, it } from "vitest";
import { createSeoEngine, SchemaTypes } from "../src/index.ts";

describe("public exports", () => {
  it("exports createSeoEngine", () => {
    expect(createSeoEngine).toBeTypeOf("function");
  });

  it("exports SchemaTypes", () => {
    expect(SchemaTypes).toBeDefined();
  });
});
