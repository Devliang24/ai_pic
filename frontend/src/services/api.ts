import axios from "axios";
import type { GenerateOptions, GenerateResult, GalleryItem } from "../types";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:3001/api";

const api = axios.create({
  baseURL: apiBaseUrl,
});

export async function generateText2Img(prompt: string, options: GenerateOptions) {
  const { data } = await api.post<{ data: GenerateResult }>("/generate/text2img", {
    prompt,
    ...options,
  });
  return data.data;
}

export async function generateImg2Img(
  prompt: string,
  imageUrl: string,
  options: GenerateOptions,
  styleMode?: string
) {
  const { data } = await api.post<{ data: GenerateResult }>("/generate/img2img", {
    prompt,
    imageUrl,
    styleMode,
    ...options,
  });
  return data.data;
}

export async function uploadImage(file: File) {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post<{ data: { url: string } }>("/upload", form);
  return data.data.url;
}

export async function listGallery() {
  const { data } = await api.get<{ data: GalleryItem[] }>("/gallery");
  return data.data;
}

export async function addGallery(item: GalleryItem) {
  const { data } = await api.post<{ data: GalleryItem }>("/gallery", item);
  return data.data;
}

export async function removeGallery(id: string) {
  const { data } = await api.delete<{ data: { removed: boolean } }>(
    `/gallery/${id}`
  );
  return data.data.removed;
}
