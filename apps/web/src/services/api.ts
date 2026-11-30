const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export type Album = {
  id: string;
  name: string;
  description?: string;
  totalStickers: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type Sticker = {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
};

export type StickerStatus = 'have' | 'need' | 'duplicate';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

export async function fetchAlbums(): Promise<Album[]> {
  return fetchJson<Album[]>(`${API_BASE}/albums`);
}

export async function fetchAlbum(id: string): Promise<Album> {
  return fetchJson<Album>(`${API_BASE}/albums/${id}`);
}

export async function fetchStickers(albumId: string): Promise<Sticker[]> {
  return fetchJson<Sticker[]>(`${API_BASE}/albums/${albumId}/stickers`);
}

export async function updateStickerStatus(
  stickerId: string,
  status: StickerStatus
): Promise<{ status: StickerStatus }> {
  return fetchJson(`${API_BASE}/users/me/collection/${stickerId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}
