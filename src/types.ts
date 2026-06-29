export type SeoDTO = {
  title: string;
  description: string;

  url?: string;
  image?: string;
  siteName?: string;

  locale?: string;
};

type SeoScore = {
  score: number;
  issues: string[];
  grade: string;
};


export type SeoPlugin = {
  name: string;
  
  beforeGenerate?: (dto: SeoDTO) => SeoDTO;
  afterGenerate?: (result: SeoResult, dto: SeoDTO) => SeoResult;
};

export const SchemaTypes = {
  WebPage: "WebPage",
  Article: "Article",
  Organization: "Organization",
} as const;

export type SchemaType = (typeof SchemaTypes)[keyof typeof SchemaTypes];

export type SeoEngineConfig = {
  siteName?: string;
  locale?: string;
  twitterCard?: string;
  plugins?: SeoPlugin[];
  debug?: boolean;
  schemaType?: SchemaType;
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