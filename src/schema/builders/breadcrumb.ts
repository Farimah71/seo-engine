import type { SeoDTO } from "../../types.js";

export const buildBreadcrumbListSchema = (dto: SeoDTO) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",

  itemListElement: (dto.breadcrumbs ?? []).map((breadcrumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: breadcrumb.name,
    ...(breadcrumb.url && {
      item: breadcrumb.url,
    }),
  })),
});
