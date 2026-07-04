import type { SeoResult } from "./types.js";

export const renderMetaTags = (data: SeoResult) => {
  const metaTags: string[] = [];

  // title
  metaTags.push(`<title>${data.title}</title>`);

  // meta
  for (const [key, value] of Object.entries(data.meta)) {
    metaTags.push(`<meta name="${key}" content="${value}" />`);
  }

  // canonical
  for (const [key, value] of Object.entries(data.link)) {
    metaTags.push(`<link rel="${key}" href="${value}" />`);
  }

  // OpenGraph
  for (const [key, value] of Object.entries(data.openGraph)) {
    metaTags.push(`<meta property="${key}" content="${value}" />`);
  }

  // Twitter
  for (const [key, value] of Object.entries(data.twitter)) {
    metaTags.push(`<meta name="${key}" content="${value}" />`);
  }

  // JSON-LD (schema)
  if (data.structuredData) {
    metaTags.push(
      `<script type="application/ld+json">${JSON.stringify(
        data.structuredData,
      )}</script>`,
    );
  }

  return metaTags.join("\n");
};
