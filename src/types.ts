import type { SchemaType, SchemaBuilder } from "./schema/index.js";

export type SeoDTO = {
  title: string;
  description?: string;

  url?: string;
  image?: string;
  siteName?: string;

  locale?: string;
  author?: string;
  publisher?: string;
  publishedAt?: string;
  modifiedAt?: string;

  breadcrumbs?: Array<{
    name: string;
    url?: string;
  }>;

  sameAs?: string[];

  contactPoint?: {
    telephone?: string;
    contactType?: string;
  };

  about?: string;

  parentUrl?: string;

  // FAQPage
  faqs?: Array<{
    question: string;
    answer: string;
  }>;

  // Product
  brand?: string;
  sku?: string;
  mpn?: string;

  offers?: {
    price: string;
    priceCurrency: string;
    availability?: string;
    url?: string;
  };

  rating?: {
    value: string;
    bestRating?: string;
    worstRating?: string;
  };

  review?: Array<{
    author?: string;
    reviewBody?: string;
  }>;

  // HowTo
  steps?: Array<{
    text: string;
    name?: string;
    url?: string;
  }>;

  totalTime?: string;

  estimatedCost?: {
    currency: string;
    value: string;
  };

  supply?: string[];
  tool?: string[];
};

type SeoScore = {
  score: number;
  issues: string[];
  grade: string;
};

export type SeoDefaults = {
  siteName: string;
  locale: string;
  twitterCard: TwitterCard;
};

export type SeoPlugin = {
  name: string;
  priority?: number;

  beforeGenerate?: (dto: SeoDTO, defaults: SeoDefaults) => SeoDTO;
  afterGenerate?: (
    result: SeoResult,
    dto: SeoDTO,
    defaults: SeoDefaults,
  ) => SeoResult;
};

export type SeoPluginFactory<T = unknown> = (options: T) => SeoPlugin;

export type TwitterCard = "summary" | "summary_large_image";

export type SeoEngineConfig = {
  siteName?: string;
  locale?: string;
  twitterCard?: TwitterCard;
  plugins?: SeoPlugin[];
  debug?: boolean;
  schemaType?: SchemaType;
  schemaBuilder?: SchemaBuilder;
};

export type SeoResult = {
  title: string;
  meta: Record<string, string>;
  link: Record<string, string>;
  openGraph: Record<string, string>;
  twitter: Record<string, string>;

  seoScore?: SeoScore | undefined;

  structuredData?: Record<string, unknown>;

  html?: string;
};

export type SeoEngine = {
  generate: (dto: SeoDTO) => SeoResult;
};
