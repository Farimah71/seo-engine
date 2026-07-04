import type { SeoDTO } from "./types.js";

const TITLE_SCORE = 30;
const DESCRIPTION_SCORE = 30;
const URL_SCORE = 15;
const IMAGE_SCORE = 15;
const BONUS_SCORE = 10;

export const scoreSeo = (dto: SeoDTO) => {
  let score = 0;
  const issues: string[] = [];

  // Title
  if (dto.title) {
    score += TITLE_SCORE;
  } else {
    issues.push("Missing title");
  }

  // Description
  if (dto.description) {
    score += DESCRIPTION_SCORE;
  } else {
    issues.push("Missing description");
  }

  // URL
  if (dto.url) {
    score += URL_SCORE;
  } else {
    issues.push("Missing canonical URL");
  }

  // Image (OG richness)
  if (dto.image) {
    score += IMAGE_SCORE;
  } else {
    issues.push("Missing og:image");
  }

  // Site richness bonus
  if (dto.title && dto.description && dto.url && dto.image) {
    score += BONUS_SCORE;
  }

  return {
    score,
    issues,
    grade:
      score >= 90
        ? "A ⭐⭐⭐⭐⭐"
        : score >= 80
          ? "B ⭐⭐⭐⭐"
          : score >= 70
            ? "C ⭐⭐⭐"
            : score >= 60
              ? "D ⭐⭐"
              : "F ⭐",
  };
};
