# seo-engine

## 1.2.0

### Minor Changes

- afb5610: Add FAQPage, Product, and HowTo JSON-LD schema builders

  - FAQPage: maps `dto.faqs` to `Question` / `acceptedAnswer` entries
  - Product: builds a `Product` with `brand`, `offers`, `aggregateRating`, and `review`
  - HowTo: builds a `HowTo` with `HowToStep` (1-based `position`), `supply` / `tool`, `estimatedCost`, and `totalTime`

  Extends the `SeoDTO` with the fields consumed by the new builders and registers the builders in `schemaRegistry`.

## 1.1.1

### Patch Changes

- a493860: Update package documentation by editing features and adding logo

## 1.1.0

### Minor Changes

- ebbf07f: Expand structured data support with richer schema builders
- 0db5513: Improve built-in schema builders with richer structured data fields
- f8e7cc8: Add SEO DTO validation and improve invalid input handling

### Patch Changes

- 3566a30: Improve SEO generation performance by caching static schema builder resolution.
