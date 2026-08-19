import type { SeoDTO } from "../../types.js";

export const buildProductSchema = (dto: SeoDTO) => {
  const aggregateRating = dto.rating
    ? {
        "@type": "AggregateRating",
        ...(dto.rating.value && { ratingValue: dto.rating.value }),
        ...(dto.rating.bestRating && { bestRating: dto.rating.bestRating }),
        ...(dto.rating.worstRating && { worstRating: dto.rating.worstRating }),
      }
    : undefined;

  const review = Array.isArray(dto.review)
    ? dto.review.map((item) => ({
        "@type": "Review",
        ...(item.author && {
          author: {
            "@type": "Person",
            name: item.author,
          },
        }),
        ...(item.reviewBody && { reviewBody: item.reviewBody }),
      }))
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",

    name: dto.title,

    ...(dto.description && {
      description: dto.description,
    }),

    ...(dto.image && {
      image: dto.image,
    }),

    ...(dto.brand && {
      brand: {
        "@type": "Brand",
        name: dto.brand,
      },
    }),

    ...(dto.sku && { sku: dto.sku }),
    ...(dto.mpn && { mpn: dto.mpn }),

    ...(dto.offers && {
      offers: {
        "@type": "Offer",
        ...(dto.offers.price && { price: dto.offers.price }),
        ...(dto.offers.priceCurrency && {
          priceCurrency: dto.offers.priceCurrency,
        }),
        ...(dto.offers.availability && {
          availability: dto.offers.availability,
        }),
        ...(dto.offers.url && {
          url: dto.offers.url,
        }),
      },
    }),

    ...(aggregateRating && { aggregateRating }),

    ...(review && { review }),
  };
};
