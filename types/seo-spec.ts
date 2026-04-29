export type SearchIntent =
  | "informational"
  | "navigational"
  | "commercial"
  | "transactional";

export interface SeoSpec {
  id: number;
  title: string;
  searchIntent: SearchIntent;
  layout: string;
  cta: string;
}

export interface GenerateRequest {
  input: string;
  apiKey: string;
}

export interface GenerateResponse {
  specs: SeoSpec[];
}
