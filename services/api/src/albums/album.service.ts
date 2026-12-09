import { Injectable, NotFoundException } from '@nestjs/common';

export interface Album {
  id: string;
  name: string;
  description?: string;
  totalStickers: number;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Sticker {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
}

@Injectable()
export class AlbumService {
  private albums: Map<string, Album> = new Map();
  private stickers: Map<string, Sticker> = new Map();

  constructor() {
    // Generate UUID v4 using Node.js crypto
    const generateId = (): string => {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    };

    // Initialize with some sample data
    const sampleAlbum: Album = {
      id: generateId(),
      name: 'Album Cody 2024',
      description: 'Album oficial de stickers de Cody',
      totalStickers: 200,
      imageUrl: '/images/album-default.jpg',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.albums.set(sampleAlbum.id, sampleAlbum);

    // Add some sample stickers
    for (let i = 1; i <= 10; i++) {
      const sticker: Sticker = {
        id: generateId(),
        albumId: sampleAlbum.id,
        number: i,
        name: `Sticker ${i}`,
        rarity: i % 10 === 0 ? 'legendary' : i % 20 === 0 ? 'rare' : 'common',
      };
      this.stickers.set(sticker.id, sticker);
    }
  }

  getAllAlbums(): Album[] {
    return Array.from(this.albums.values());
  }

  getAlbumById(id: string): Album {
    const album = this.albums.get(id);
    if (!album) {
      throw new NotFoundException(`Album with ID ${id} not found`);
    }
    return album;
  }

  getStickersByAlbumId(albumId: string): Sticker[] {
    return Array.from(this.stickers.values()).filter(sticker => sticker.albumId === albumId);
  }

  getStickerById(albumId: string, stickerId: string): Sticker {
    const sticker = this.stickers.get(stickerId);
    if (!sticker || sticker.albumId !== albumId) {
      throw new NotFoundException(`Sticker with ID ${stickerId} not found in album ${albumId}`);
    }
    return sticker;
  }

  createAlbum(
    name: string,
    description?: string,
    totalStickers: number = 200,
    imageUrl?: string
  ): Album {
    const generateId = (): string => {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    };

    const album: Album = {
      id: generateId(),
      name,
      description,
      totalStickers,
      imageUrl,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.albums.set(album.id, album);
    return album;
  }

  updateAlbum(id: string, updates: Partial<Album>): Album {
    const album = this.getAlbumById(id);
    const updatedAlbum = { ...album, ...updates, updatedAt: new Date() };
    this.albums.set(id, updatedAlbum);
    return updatedAlbum;
  }

  deleteAlbum(id: string): void {
    this.albums.delete(id);
    // Also delete associated stickers
    for (const stickerId of this.stickers.keys()) {
      const sticker = this.stickers.get(stickerId);
      if (sticker && sticker.albumId === id) {
        this.stickers.delete(stickerId);
      }
    }
  }
}
