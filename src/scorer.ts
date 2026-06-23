import type { SeoDTO } from "./types.js";

export const scoreSeo = (dto: SeoDTO) => {
  let score = 0;
  const issues = [];

  // Title
  if (dto.title) {
    score += 25;
  } else {
    issues.push("Missing title");
  }

  // Description
  if (dto.description) {
    score += 25;
  } else {
    issues.push("Missing description");
  }

  // URL
  if (dto.url) {
    score += 15;
  } else {
    issues.push("Missing canonical URL");
  }

  // Image (OG richness)
  if (dto.image) {
    score += 20;
  } else {
    issues.push("Missing og:image");
  }

  // Site richness bonus
  if (dto.title && dto.description && dto.url && dto.image) {
    score += 15;
  }

  return {
    score,
    issues,
    grade:
      score >= 90
        ? "A ⭐⭐⭐⭐⭐"
        : score >= 75
          ? "B ⭐⭐⭐⭐"
          : score >= 60
            ? "C ⭐⭐⭐"
            : score >= 40
              ? "D ⭐⭐"
              : "F ⭐",
  };
};
