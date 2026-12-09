export interface Album {
  id: string;
  name: string;
  description?: string;
  totalStickers: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
  progress?: number;
}

export interface Sticker {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: "common" | "rare" | "legendary";
}

export type StickerStatus = "have" | "need" | "duplicate";

export interface UserSticker {
  id: string;
  userId: string;
  stickerId: string;
  status: StickerStatus;
  quantity: number;
  updatedAt: string;
}

export interface AlbumWithStickers extends Album {
  stickers: Sticker[];
}
