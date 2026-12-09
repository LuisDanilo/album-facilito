import { type Album, type Sticker } from "../types/album";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export async function fetchAlbums(): Promise<Album[]> {
  const response = await fetch(`${API_BASE}/albums`);
  if (!response.ok) {
    throw new Error("Failed to fetch albums");
  }
  return response.json();
}

export async function fetchAlbum(id: string): Promise<AlbumWithStickers> {
  const response = await fetch(`${API_BASE}/albums/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch album ${id}`);
  }
  return response.json();
}

export async function fetchStickers(albumId: string): Promise<Sticker[]> {
  const response = await fetch(`${API_BASE}/albums/${albumId}/stickers`);
  if (!response.ok) {
    throw new Error(`Failed to fetch stickers for album ${albumId}`);
  }
  return response.json();
}

export async function fetchSticker(albumId: string, stickerId: string): Promise<Sticker> {
  const response = await fetch(`${API_BASE}/albums/${albumId}/stickers/${stickerId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch sticker ${stickerId} for album ${albumId}`);
  }
  return response.json();
}

export interface AlbumWithStickers extends Album {
  stickers: Sticker[];
}
