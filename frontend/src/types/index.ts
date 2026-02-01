export type Mode = "text2img" | "img2img" | "style";

export type Quality = "sd" | "hd" | "2k" | "4k";

export interface GenerateOptions {
  ratio: string;
  count: number;
  quality: Quality;
}

export interface GenerateResult {
  images: string[];
  width: number;
  height: number;
  options: GenerateOptions;
  duration?: number;
  tokens?: number;
}

export interface GalleryItem {
  id: string;
  url: string;
  prompt: string;
  mode: Mode;
  createdAt: string;
  options: GenerateOptions;
}
