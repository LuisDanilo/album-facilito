import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlbumDto } from './albums.dto';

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
}
