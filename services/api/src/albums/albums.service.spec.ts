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

  describe('getTopStickers', () => {
    it('should return stickers with rank starting at 1', () => {
      const top = service.getTopStickers(10);
      expect(top.length).toBeGreaterThan(0);
      expect(top[0].rank).toBe(1);
      expect(top[0]).toHaveProperty('timesCollected');
      expect(top.length).toBeLessThanOrEqual(10);
    });

    it('should sort by collection count descending', () => {
      const top = service.getTopStickers(10);
      const counts = top.map(s => s.timesCollected);
      for (let i = 1; i < counts.length; i++) {
        expect(counts[i - 1]).toBeGreaterThanOrEqual(counts[i]);
      }
    });

    it('should respect the limit', () => {
      const top = service.getTopStickers(2);
      expect(top.length).toBeLessThanOrEqual(2);
    });

    it('should filter by timeframe (week excludes old collections)', () => {
      const all = service.getTopStickers(50, 'all_time');
      const week = service.getTopStickers(50, 'week');
      expect(week.length).toBeLessThanOrEqual(all.length);
    });

    it('should filter by albumId', () => {
      const stickers = service.getStickers('1');
      const top = service.getTopStickers(50, 'all_time', '1');
      if (top.length > 0) {
        const albumIds = new Set(stickers.map(s => s.id));
        for (const entry of top) {
          expect(albumIds.has(entry.id)).toBe(true);
        }
      }
    });
  });

  describe('getLikedAlbums', () => {
    it('should return albums with rank starting at 1', () => {
      const liked = service.getLikedAlbums(10);
      expect(liked.length).toBeGreaterThan(0);
      expect(liked[0].rank).toBe(1);
      expect(liked[0]).toHaveProperty('timesLiked');
    });

    it('should sort by like count descending', () => {
      const liked = service.getLikedAlbums(10);
      const counts = liked.map(a => a.timesLiked);
      for (let i = 1; i < counts.length; i++) {
        expect(counts[i - 1]).toBeGreaterThanOrEqual(counts[i]);
      }
    });

    it('should respect the limit', () => {
      const liked = service.getLikedAlbums(1);
      expect(liked.length).toBeLessThanOrEqual(1);
    });
  });

  describe('likeAlbum / unlikeAlbum', () => {
    it('should like an album idempotently', () => {
      const album = service.create({ name: 'Like Test Album', totalStickers: 10 });
      service.likeAlbum(album.id, 'user-1');
      service.likeAlbum(album.id, 'user-1'); // idempotent
      const liked = service.getLikedAlbums(50, 'all_time');
      const entry = liked.find(a => a.id === album.id);
      expect(entry).toBeDefined();
      expect(entry!.timesLiked).toBe(1);
    });

    it('should throw NotFoundException when liking a missing album', () => {
      expect(() => service.likeAlbum('missing-album', 'user-1')).toThrow(NotFoundException);
    });

    it('should remove a like with unlikeAlbum', () => {
      const album = service.create({ name: 'Unlike Test Album', totalStickers: 10 });
      service.likeAlbum(album.id, 'new-user');
      const before = service.getLikedAlbums(50, 'all_time').find(a => a.id === album.id);
      expect(before?.timesLiked).toBe(1);
      service.unlikeAlbum(album.id, 'new-user');
      const after = service.getLikedAlbums(50, 'all_time').find(a => a.id === album.id);
      expect(after?.timesLiked ?? 0).toBe(0);
    });

    it('should throw NotFoundException when unliking a missing album', () => {
      expect(() => service.unlikeAlbum('missing-album', 'user-1')).toThrow(NotFoundException);
    });
  });
});
