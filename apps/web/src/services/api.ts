import axios, { AxiosInstance } from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export interface Album {
  id: string;
  name: string;
  description: string;
  totalStickers: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Sticker {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
  createdAt: string;
  updatedAt: string;
}

export const fetchAlbums = async (): Promise<Album[]> => {
  const { data } = await api.get('/albums');
  return data;
};

export const fetchAlbum = async (id: string): Promise<Album> => {
  const { data } = await api.get(`/albums/${id}`);
  return data;
};

export const fetchStickers = async (albumId: string): Promise<Sticker[]> => {
  const { data } = await api.get(`/albums/${albumId}/stickers`);
  return data;
};

export const addStickerToUserCollection = async (
  userId: string,
  stickerNumber: number,
  stickerName: string,
  rarity: 'common' | 'rare' | 'legendary'
): Promise<{ sticker: any; collection: any }> => {
  const { data } = await api.post(`/albums/onboarding/add-sticker`, {
    userId,
    stickerNumber,
    stickerName,
    rarity,
  });
  return data;
};

export default api;
