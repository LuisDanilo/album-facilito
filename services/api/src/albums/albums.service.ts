import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlbumDto } from './albums.dto';
import { CreateStickerDto } from './albums.dto';

export type Timeframe = 'all_time' | 'week' | 'month';

export interface TopSticker {
  id: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
  timesCollected: number;
  rank: number;
}

export interface LikedAlbum {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  totalStickers: number;
  timesLiked: number;
  rank: number;
}

const TIMEFRAME_DURATION_MS: Record<Exclude<Timeframe, 'all_time'>, number> = {
  week: 7 * 24 * 60 * 60 * 1000,
  month: 30 * 24 * 60 * 60 * 1000,
};

export interface Sticker {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
  createdAt: Date;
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
  likes: AlbumLike[];
}

export interface AlbumLike {
  id: string;
  albumId: string;
  userId: string;
  createdAt: Date;
}

export interface UserCollection {
  id: string;
  userId: string;
  stickerId: string;
  status: 'have' | 'need' | 'duplicate';
  quantity: number;
  createdAt: Date;
}

@Injectable()
export class AlbumsService {
  private albums: Album[] = [];
  private stickers: Sticker[] = [];
  private userCollections: UserCollection[] = [];

  // Seed some initial data
  seedData() {
    if (this.albums.length > 0) return;

    const now = new Date();
    const album: Album = {
      id: '1',
      name: "Cody's Sticker Album",
      description: 'Album de stickers de Cody',
      totalStickers: 100,
      imageUrl: '/cody-album-cover.jpg',
      createdAt: now,
      updatedAt: now,
      stickers: [],
      likes: [],
    };

    // Create 100 stickers
    for (let i = 1; i <= 100; i++) {
      const sticker: Sticker = {
        id: `${i}`,
        albumId: '1',
        number: i,
        name: `Sticker #${i}`,
        rarity: i % 10 === 0 ? 'legendary' : i % 5 === 0 ? 'rare' : 'common',
        createdAt: now,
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
        createdAt: now,
      };
      this.userCollections.push(collection);
    }

    // Seed likes so the first album starts ranked above the rest
    for (let userId = 1; userId <= 3; userId++) {
      album.likes.push({
        id: `like-1-${userId}`,
        albumId: '1',
        userId: `user-${userId}`,
        createdAt: now,
      });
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
      likes: [],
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
      createdAt: new Date(),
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
        createdAt: new Date(),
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
        createdAt: new Date(),
      } as UserCollection;
      this.userCollections.push(collection);
    } else {
      // Update existing collection
      collection.status = 'have';
      collection.quantity = (collection.quantity || 1) + 1;
    }

    return { sticker, collection };
  }

  getTopStickers(limit: number, timeframe: Timeframe = 'all_time', albumId?: string): TopSticker[] {
    this.seedData();

    const since =
      timeframe === 'all_time' ? 0 : Date.now() - TIMEFRAME_DURATION_MS[timeframe];

    const counts = new Map<string, number>();
    for (const collection of this.userCollections) {
      if (collection.status !== 'have') continue;
      if (collection.createdAt.getTime() < since) continue;
      counts.set(collection.stickerId, (counts.get(collection.stickerId) ?? 0) + 1);
    }

    const ranked = this.stickers
      .filter(s => !albumId || s.albumId === albumId)
      .map(sticker => ({
        sticker,
        timesCollected: counts.get(sticker.id) ?? 0,
      }))
      .sort(
        (a, b) =>
          b.timesCollected - a.timesCollected || a.sticker.number - b.sticker.number
      )
      .slice(0, limit);

    return ranked.map(({ sticker, timesCollected }, index) => ({
      id: sticker.id,
      number: sticker.number,
      name: sticker.name,
      imageUrl: sticker.imageUrl,
      rarity: sticker.rarity,
      timesCollected,
      rank: index + 1,
    }));
  }

  getLikedAlbums(limit: number, timeframe: Timeframe = 'month'): LikedAlbum[] {
    this.seedData();

    const since =
      timeframe === 'all_time' ? 0 : Date.now() - TIMEFRAME_DURATION_MS[timeframe];

    const ranked = this.albums
      .map(album => ({
        album,
        timesLiked: album.likes.filter(like => like.createdAt.getTime() >= since).length,
      }))
      .sort(
        (a, b) =>
          b.timesLiked - a.timesLiked ||
          a.album.createdAt.getTime() - b.album.createdAt.getTime()
      )
      .slice(0, limit);

    return ranked.map(({ album, timesLiked }, index) => ({
      id: album.id,
      name: album.name,
      description: album.description,
      imageUrl: album.imageUrl,
      totalStickers: album.totalStickers,
      timesLiked,
      rank: index + 1,
    }));
  }

  likeAlbum(albumId: string, userId: string): void {
    this.seedData();

    const album = this.albums.find(a => a.id === albumId);
    if (!album) {
      throw new NotFoundException(`Album with ID ${albumId} not found`);
    }

    const alreadyLiked = album.likes.some(like => like.userId === userId);
    if (!alreadyLiked) {
      album.likes.push({
        id: `like-${albumId}-${userId}`,
        albumId,
        userId,
        createdAt: new Date(),
      });
    }
  }

  unlikeAlbum(albumId: string, userId: string): void {
    this.seedData();

    const album = this.albums.find(a => a.id === albumId);
    if (!album) {
      throw new NotFoundException(`Album with ID ${albumId} not found`);
    }

    album.likes = album.likes.filter(like => like.userId !== userId);
  }
}
