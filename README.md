# seo-engine

A lightweight, framework-agnostic TypeScript library for generating SEO metadata, Open Graph data, Twitter Cards, structured data, and HTML output from a single configuration object.

> Generate consistent SEO data with sensible defaults, extensible plugins, configurable schema builders, and optional SEO scoring.

---

## ✨ Features

- 🚀 Framework-agnostic
- 📝 TypeScript-first API
- 🔌 Extensible plugin system
- 🏗️ Configurable schema builders
- 🌐 Open Graph support
- 🐦 Twitter Card support
- 📄 Canonical URL generation
- 🧩 JSON-LD structured data
- ✨ Sensible defaults and fallbacks
- 📊 Optional SEO scoring
- 🧪 Fully tested and designed for extensibility

---

## 📦 Installation

```bash
npm install seo-engine
```

---

## Requirements

- Node.js >= 20
- TypeScript support included

---

## 🚀 Quick Start

```ts
import { createSeoEngine } from "seo-engine";

const seo = createSeoEngine({
  siteName: "My App",
});

const result = seo.generate({
  title: "Home",
  description: "Welcome to my website",
  url: "https://example.com",
});

console.log(result);
```

The generated result contains:

```ts
{
  title,
  meta,
  link,
  openGraph,
  twitter,
  structuredData,
  html,
}
```

---

## ⚙️ Configuration

```ts
import { createSeoEngine } from "seo-engine";

const seo = createSeoEngine({
  siteName: "My App",
  locale: "en_US",
  twitterCard: "summary_large_image",
  debug: true,
});
```

Available options:

| Option          | Description                               |
| --------------- | ----------------------------------------- |
| `siteName`      | Default website name                      |
| `locale`        | Default locale for metadata               |
| `twitterCard`   | Twitter Card type                         |
| `plugins`       | Custom SEO plugins                        |
| `schemaType`    | Built-in schema type                      |
| `schemaBuilder` | Custom JSON-LD builder                    |
| `debug`         | Enables debug information and SEO scoring |

---

## 📄 Generating SEO Data

The engine accepts a simple DTO:

```ts
const result = seo.generate({
  title: "About Us",
  description: "Learn more about our company",
  url: "https://example.com/about",
  image: "https://example.com/image.png",
});
```

`title` is required.

Other fields are optional and can be generated or extended through plugins and fallbacks.

---

## 🔌 Plugins

Plugins allow you to customize the SEO generation pipeline.

A plugin can:

- modify input before generation
- modify output after generation
- add custom SEO processing rules

Example:

```ts
import type { SeoPlugin } from "seo-engine";

const titleCleaner: SeoPlugin = {
  name: "title-cleaner",

  beforeGenerate(dto) {
    return {
      ...dto,
      title: dto.title.trim(),
    };
  },
};
```

Register the plugin:

```ts
const seo = createSeoEngine({
  plugins: [titleCleaner],
});
```

Plugins can also define execution order using `priority`:

```ts
const plugin: SeoPlugin = {
  name: "example-plugin",
  priority: 10,

  afterGenerate(result) {
    return result;
  },
};
```

### Plugin Factories

For reusable and configurable plugins, you can create a factory function that returns a `SeoPlugin`.

Example:

```ts
import type { SeoPlugin } from "seo-engine";

const createTitleCleaner = (options: { maxLength: number }): SeoPlugin => ({
  name: "title-cleaner",

  beforeGenerate(dto) {
    return {
      ...dto,
      title: dto.title.slice(0, options.maxLength),
    };
  },
});
```

Use the plugin factory:

```ts
const seo = createSeoEngine({
  plugins: [
    createTitleCleaner({
      maxLength: 60,
    }),
  ],
});
```

Plugin factories are useful for creating reusable plugins with custom configuration.

---

## 🏗️ Custom Schema Builders

Built-in schemas are supported:

- WebPage
- Article
- Organization
- BreadcrumbList

You can also provide your own JSON-LD schema:

```ts
const seo = createSeoEngine({
  schemaBuilder: (dto) => ({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: dto.title,
  }),
});
```

---

## 📊 SEO Scoring

Enable scoring with:

```ts
const seo = createSeoEngine({
  debug: true,
});
```

The result will include:

```ts
result.seoScore;
```

with:

- score
- grade
- detected issues

---

## ⚠️ Error Handling

The engine provides structured errors:

```ts
try {
  seo.generate({
    title: "",
  });
} catch (error) {
  console.log(error.code);
}
```

Available error codes:

```ts
ERROR_CODES.INVALID_INPUT;
```

---

## 📚 API

### `createSeoEngine(config)`

Creates a new SEO engine instance.

### `generate(dto)`

Generates SEO metadata from an SEO DTO.

### Exported Types

The package exports:

```ts
SeoDTO;
SeoResult;
SeoEngine;
SeoEngineConfig;
SeoPlugin;
SeoPluginFactory;
SeoDefaults;
SchemaBuilder;
SchemaType;
```

---

## 🛣️ Roadmap

- Additional schema types (FAQPage, Product, etc.)
- More official plugins
- Framework-specific integrations
- Automated release workflows
- Extended SEO analysis

---

## 🤝 Contributing

Contributions, bug reports, feature requests, and improvements are welcome.

Please open an issue or pull request on GitHub with a clear description of the change.

---

## 📄 License

MIT © 2026 Farimah Fattahi
