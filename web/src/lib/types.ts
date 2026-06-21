export type Platform = "linkedin" | "instagram-reel" | "youtube-short" | "youtube-long";

export interface GenerateRequest {
  topic: string;
  platforms: Platform[];
}

export interface PlatformContent {
  platform: Platform;
  caption: string;
  hashtags: string[];
  hook: string;
  tips: string[];
}

export interface GenerateResponse {
  success: boolean;
  results: PlatformContent[];
  error?: string;
}

export interface OllamaConfig {
  baseUrl: string;
  model: string;
}

export interface BrandKit {
  primaryColor: string;
  accentColor: string;
  fontDisplay: string;
  fontBody: string;
  logoPath: string | null;
  brandName: string;
  updatedAt: string;
}
