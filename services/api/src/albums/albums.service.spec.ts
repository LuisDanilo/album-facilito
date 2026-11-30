import { NotFoundException } from '@nestjs/common';
import { describe, it, expect, beforeEach } from 'vitest';
import { AlbumsService } from './albums.service';

describe('AlbumsService', () => {
  let service: AlbumsService;

  beforeEach(() => {
    service = new AlbumsService();
    service.seedData();
  });

  describe('getAlbums', () => {
    it('should return an array of albums', () => {
      const albums = service.getAlbums();
      expect(albums).toBeInstanceOf(Array);
      expect(albums.length).toBeGreaterThan(0);
      expect(albums[0]).toHaveProperty('id');
      expect(albums[0]).toHaveProperty('name');
    });
  });

  describe('getAlbum', () => {
    it('should return an album by ID', () => {
      const albums = service.getAlbums();
      const album = service.getAlbum(albums[0].id);
      expect(album).toBeDefined();
      expect(album.id).toBe(albums[0].id);
    });

    it('should throw NotFoundException for non-existent album', () => {
      expect(() => service.getAlbum('non-existent-id')).toThrow(NotFoundException);
    });
  });

  describe('getStickers', () => {
    it('should return stickers for an album', () => {
      const stickers = service.getStickers('1');
      expect(stickers).toBeInstanceOf(Array);
      expect(stickers.length).toBe(100);
    });
  });

  describe('getUserCollection', () => {
    it('should return user collection', () => {
      const collection = service.getUserCollection('user-1');
      expect(collection).toBeInstanceOf(Array);
      expect(collection.length).toBeGreaterThan(0);
    });

    it('should return specific sticker from collection', () => {
      const collection = service.getUserCollection('user-1', '1');
      expect(collection).toBeDefined();
      expect(collection?.status).toBeDefined();
    });
  });

  describe('updateCollectionStatus', () => {
    it('should update collection status to "have"', () => {
      const result = service.updateCollectionStatus('user-1', '1', 'have');
      expect(result.status).toBe('have');
    });

    it('should update collection status to "need"', () => {
      const result = service.updateCollectionStatus('user-1', '1', 'need');
      expect(result.status).toBe('need');
    });

    it('should update collection status to "duplicate"', () => {
      const result = service.updateCollectionStatus('user-1', '1', 'duplicate');
      expect(result.status).toBe('duplicate');
    });

    it('should create new collection entry if not exists', () => {
      const result = service.updateCollectionStatus('user-1', '999', 'have');
      expect(result).toBeDefined();
      expect(result.status).toBe('have');
    });
  });
});
