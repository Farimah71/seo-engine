export const ERROR_CODES = {
  INVALID_INPUT: "INVALID_INPUT",
  INVALID_SCHEMA: "INVALID_SCHEMA",
  GENERATION_FAILED: "GENERATION_FAILED",
} as const;

export const createSeoEngineError = (
  message: string,
  code: keyof typeof ERROR_CODES,
) => ({
  name: "SeoEngineError",
  message,
  code: ERROR_CODES[code],
});
