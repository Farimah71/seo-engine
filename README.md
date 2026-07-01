# seo-engine

A lightweight, framework-agnostic TypeScript library for generating SEO metadata from a single configuration object.

> Generate consistent meta tags, Open Graph data, Twitter cards, structured data, and HTML output with an extensible plugin system.

---

## ✨ Features

- 🚀 Framework-agnostic
- 📝 TypeScript-first API
- 🔌 Plugin architecture
- 🏗️ Configurable schema builders
- 🌐 Open Graph support
- 🐦 Twitter Card support
- 📄 Canonical URL generation
- 🧩 JSON-LD structured data
- ✨ Sensible defaults and fallbacks
- 📊 Optional SEO scoring
- 🧪 Designed for testing and extensibility

---

## 📦 Installation

```bash
npm install seo-engine
```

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

---

## 📄 Output

The generated result includes:

- SEO title
- Meta tags
- Open Graph tags
- Twitter Card tags
- Canonical link
- Structured data (JSON-LD)
- Rendered HTML
- Optional SEO score

---

## ⚙️ Configuration

```ts
createSeoEngine({
  siteName: "My App",
  locale: "en_US",
  twitterCard: "summary_large_image",
  plugins: [],
  schemaType: "WebPage",
  debug: true,
});
```

---

## 🔌 Plugins

Extend the generation pipeline with custom plugins.

Plugins can:

- Run before SEO generation
- Run after SEO generation
- Modify the input DTO
- Modify the generated output

---

## 🏗️ Schema Builders

Built-in schema types include:

- WebPage
- Article
- Organization

You can also provide your own custom schema builder.

---

## 📚 API

### `createSeoEngine(config)`

Creates a new SEO engine instance.

### `generate(dto)`

Generates SEO metadata from a DTO and returns the generated SEO result.

---

## 🛣️ Roadmap

- Comprehensive test suite
- Additional schema types
- More official plugins
- Framework-specific integrations
- Automated releases with GitHub Actions

---

## 🤝 Contributing

Contributions, bug reports, feature requests, and improvements are welcome.

Please read the contributing guide before submitting changes.

---

## 📄 License

MIT
