import { describe, it, expect, beforeEach } from 'vitest';
import { AlbumsController } from './albums.controller';
import { AlbumsService } from './albums.service';

describe('AlbumsController - engagement endpoints', () => {
  let controller: AlbumsController;

  beforeEach(() => {
    const service = new AlbumsService();
    service.seedData();
    controller = new AlbumsController(service);
  });

  describe('getTopStickers', () => {
    it('should return success wrapper with stickers array', () => {
      const result = controller.getTopStickers({});
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data.stickers)).toBe(true);
      expect(result.data.stickers.length).toBeGreaterThan(0);
      expect(result.data.stickers[0]).toHaveProperty('rank');
    });

    it('should pass limit and timeframe to the service', () => {
      const result = controller.getTopStickers({ limit: 2, timeframe: 'week' });
      expect(result.data.stickers.length).toBeLessThanOrEqual(2);
    });

    it('should use defaults when query is empty', () => {
      const result = controller.getTopStickers({});
      expect(result.data.stickers.length).toBeLessThanOrEqual(10);
    });
  });

  describe('getLikedAlbums', () => {
    it('should return success wrapper with albums array', () => {
      const result = controller.getLikedAlbums({});
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data.albums)).toBe(true);
      expect(result.data.albums.length).toBeGreaterThan(0);
      expect(result.data.albums[0]).toHaveProperty('timesLiked');
    });

    it('should respect the limit query', () => {
      const result = controller.getLikedAlbums({ limit: 1 });
      expect(result.data.albums.length).toBeLessThanOrEqual(1);
    });
  });

  describe('likeAlbum / unlikeAlbum', () => {
    it('should call service with the authenticated user id and return success', () => {
      const albums = controller.getAlbums() as { id: string }[];
      const albumId = albums[0].id;
      const req = { user: { id: 'user-9', email: 'u9@test.com', name: 'User 9' } };

      const likeResult = controller.likeAlbum(albumId, req);
      expect(likeResult).toEqual({ success: true });

      const unlikeResult = controller.unlikeAlbum(albumId, req);
      expect(unlikeResult).toEqual({ success: true });
    });
  });
});
