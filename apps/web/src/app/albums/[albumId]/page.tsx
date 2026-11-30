'use client';

import { Suspense, useEffect, useState } from 'react';
import { Typography, Container, CircularProgress, Box, LinearProgress } from '@mui/material';
import { useParams } from 'next/navigation';
import { StickerGrid } from '@/components/StickerGrid';
import { fetchAlbum, fetchStickers, Album, Sticker } from '@/services/api';

type StickerStatus = 'have' | 'need' | 'duplicate';

export default function AlbumDetailPage() {
  const params = useParams<{ albumId: string }>();
  const albumId = params?.albumId;

  const [album, setAlbum] = useState<Album | null>(null);
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [loadingStickers, setLoadingStickers] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statuses, setStatuses] = useState<Record<string, StickerStatus>>({});

  useEffect(() => {
    if (!albumId) return;

    const id = albumId;
    let cancelled = false;

    async function loadData() {
      try {
        const [albumData, stickersData] = await Promise.all([fetchAlbum(id), fetchStickers(id)]);

        if (cancelled) return;

        setAlbum(albumData);
        setStickers(stickersData);
        setStatuses(
          Object.fromEntries(stickersData.map(sticker => [sticker.id, 'need' as StickerStatus]))
        );
      } catch {
        if (!cancelled) {
          setError('Failed to load album data');
        }
      } finally {
        if (!cancelled) {
          setLoadingStickers(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [albumId]);

  if (!albumId) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1">
          {error ?? 'Album not found'}
        </Typography>
      </Container>
    );
  }

  if (loadingStickers) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Suspense fallback={<CircularProgress sx={{ mx: 'auto' }} />}>
          <Typography variant="h3" component="h1">
            Loading album...
          </Typography>
          <CircularProgress sx={{ my: 4 }} />
        </Suspense>
      </Container>
    );
  }

  if (!album) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1">
          {error ?? 'Album not found'}
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ mb: 4 }}>
        {album.name}
      </Typography>
      <Typography variant="body2" color="text.secondary" component="p">
        {album.description || ''}
      </Typography>

      {/* Progress bar */}
      <Box sx={{ my: 4 }}>
        <Typography variant="h6" component="div">
          Progress:{' '}
          {(album.totalStickers
            ? Math.min(
                ((stickers.filter(s => statuses[s.id] === 'have').length || 0) /
                  album.totalStickers) *
                  100,
                100
              )
            : 0
          ).toFixed(1)}
          %
        </Typography>
        <LinearProgress
          variant="determinate"
          value={
            album.totalStickers
              ? Math.min(
                  ((stickers.filter(s => statuses[s.id] === 'have').length || 0) /
                    album.totalStickers) *
                    100,
                  100
                )
              : 0
          }
          sx={{ width: '100%', mb: 2 }}
        />
      </Box>

      <Suspense fallback={<CircularProgress sx={{ mx: 'auto' }} />}>
        <StickerGrid
          stickers={stickers}
          statuses={statuses}
          onStatusChange={(stickerId: string, status: StickerStatus) => {
            // Update local state
            setStatuses(prev => ({ ...prev, [stickerId]: status }));
          }}
          loading={loadingStickers}
        />
      </Suspense>
    </Container>
  );
}
