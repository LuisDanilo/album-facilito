import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlbumDto } from './albums.dto';
import { CreateStickerDto } from './albums.dto';

export interface Sticker {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
}

export interface Album {
  id: string;
  name: string;
  description?: string;
  totalStickers: number;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
  stickers: Sticker[];
}

export interface UserCollection {
  id: string;
  userId: string;
  stickerId: string;
  status: 'have' | 'need' | 'duplicate';
  quantity: number;
}

@Injectable()
export class AlbumsService {
  private albums: Album[] = [];
  private stickers: Sticker[] = [];
  private userCollections: UserCollection[] = [];

  // Seed some initial data
  seedData() {
    if (this.albums.length > 0) return;

    const album: Album = {
      id: '1',
      name: "Cody's Sticker Album",
      description: 'Album de stickers de Cody',
      totalStickers: 100,
      imageUrl: '/cody-album-cover.jpg',
      createdAt: new Date(),
      updatedAt: new Date(),
      stickers: [],
    };

    // Create 100 stickers
    for (let i = 1; i <= 100; i++) {
      const sticker: Sticker = {
        id: `${i}`,
        albumId: '1',
        number: i,
        name: `Sticker #${i}`,
        rarity: i % 10 === 0 ? 'legendary' : i % 5 === 0 ? 'rare' : 'common',
      };
      this.stickers.push(sticker);
      album.stickers.push(sticker);
    }

    this.albums.push(album);

    // Create some user collection entries
    for (let i = 1; i <= 20; i++) {
      const collection: UserCollection = {
        id: `${i}`,
        userId: 'user-1',
        stickerId: `${i}`,
        status: i <= 5 ? 'have' : 'need',
        quantity: 1,
      };
      this.userCollections.push(collection);
    }
  }

  getAlbums() {
    this.seedData();
    return this.albums;
  }

  getAlbum(id: string) {
    this.seedData();
    const album = this.albums.find(a => a.id === id);
    if (!album) throw new NotFoundException(`Album with ID ${id} not found`);
    return album;
  }

  getStickers(albumId: string) {
    this.seedData();
    return this.stickers.filter(s => s.albumId === albumId);
  }

  create(createAlbumDto: CreateAlbumDto) {
    this.seedData();

    const now = new Date();
    const album: Album = {
      id: `${now.getTime()}`,
      name: createAlbumDto.name,
      description: createAlbumDto.description,
      totalStickers: createAlbumDto.totalStickers,
      imageUrl: createAlbumDto.imageUrl,
      createdAt: now,
      updatedAt: now,
      stickers: [],
    };

    this.albums.push(album);
    return album;
  }

  getUserCollection(userId: string, stickerId: string): UserCollection | undefined;
  getUserCollection(userId: string): UserCollection[];
  getUserCollection(userId: string, stickerId?: string) {
    this.seedData();
    if (stickerId) {
      return this.userCollections.find(c => c.userId === userId && c.stickerId === stickerId);
    }
    return this.userCollections.filter(c => c.userId === userId);
  }

  updateCollectionStatus(userId: string, stickerId: string, status: 'have' | 'need' | 'duplicate') {
    this.seedData();
    let collection = this.userCollections.find(
      c => c.userId === userId && c.stickerId === stickerId
    );
    if (!collection) {
      collection = {
        id: `${Date.now()}`,
        userId,
        stickerId,
        status,
        quantity: 1,
      } as UserCollection;
      this.userCollections.push(collection);
    } else {
      collection.status = status;
    }
    return collection;
  }

  addStickerToAlbum(albumId: string, createStickerDto: CreateStickerDto) {
    this.seedData();

    // Find the album
    const album = this.albums.find(a => a.id === albumId);
    if (!album) {
      throw new NotFoundException(`Album with ID ${albumId} not found`);
    }

    // Check if sticker number already exists in this album
    if (album.stickers.some(s => s.number === createStickerDto.number)) {
      throw new Error(`Sticker number ${createStickerDto.number} already exists in this album`);
    }

    // Create new sticker
    const newSticker: Sticker = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      albumId,
      number: createStickerDto.number,
      name: createStickerDto.name,
      imageUrl: createStickerDto.imageUrl,
      rarity: createStickerDto.rarity ?? 'common',
    };

    this.stickers.push(newSticker);
    album.stickers.push(newSticker);

    return newSticker;
  }

  async addStickerToUserCollection(
    userId: string,
    stickerNumber: number,
    stickerName: string,
    rarity: 'common' | 'rare' | 'legendary'
  ) {
    this.seedData();

    // Check if sticker already exists in user's collection
    const existingCollection = this.userCollections.find(
      c => c.userId === userId && c.stickerId.startsWith(stickerNumber.toString())
    );

    // Find or create the sticker
    let sticker = this.stickers.find(s => s.number === stickerNumber);
    if (!sticker) {
      // Generate a new sticker ID
      const newStickerId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      sticker = {
        id: newStickerId,
        albumId: '1',
        number: stickerNumber,
        name: stickerName,
        rarity,
      };
      this.stickers.push(sticker);
      // Add to album's sticker list if album exists
      const album = this.albums.find(a => a.id === '1');
      if (album && !album.stickers.some(s => s.number === stickerNumber)) {
        album.stickers.push(sticker);
      }
    }

    // Add or update user collection entry
    let collection = existingCollection as UserCollection | undefined;
    if (!collection) {
      collection = {
        id: `${Date.now()}`,
        userId,
        stickerId: sticker.id,
        status: 'have',
        quantity: 1,
      } as UserCollection;
      this.userCollections.push(collection);
    } else {
      // Update existing collection
      collection.status = 'have';
      collection.quantity = (collection.quantity || 1) + 1;
    }

    return { sticker, collection };
  }
}
