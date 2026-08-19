---
"seo-engine": minor
---

Add FAQPage, Product, and HowTo JSON-LD schema builders

- FAQPage: maps `dto.faqs` to `Question` / `acceptedAnswer` entries
- Product: builds a `Product` with `brand`, `offers`, `aggregateRating`, and `review`
- HowTo: builds a `HowTo` with `HowToStep` (1-based `position`), `supply` / `tool`, `estimatedCost`, and `totalTime`

Extends the `SeoDTO` with the fields consumed by the new builders and registers the builders in `schemaRegistry`.
