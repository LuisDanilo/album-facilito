'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  Skeleton,
  Typography,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { getLikedAlbums, LikedAlbum } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

function LikedAlbumCard({ album }: { album: LikedAlbum }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {album.imageUrl ? (
        <CardMedia
          component="img"
          image={album.imageUrl}
          alt={`Cover of ${album.name}`}
          sx={{ height: 140, objectFit: 'cover' }}
        />
      ) : (
        <Box
          sx={{
            height: 140,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'action.hover',
          }}
          aria-hidden="true"
        >
          <FavoriteIcon color="secondary" fontSize="large" />
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" component="h3" gutterBottom noWrap>
          {album.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            icon={<FavoriteIcon />}
            label={`${album.timesLiked} likes`}
            color="secondary"
            size="small"
          />
          <Typography variant="caption" color="text.secondary">
            {album.totalStickers} stickers
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

function LikedAlbumsSkeleton() {
  return (
    <Grid container spacing={3} aria-busy="true" aria-label="Loading liked albums">
      {Array.from({ length: 3 }).map((_, index) => (
        <Grid item key={index} xs={6} md={4}>
          <Card sx={{ height: '100%' }} aria-hidden="true">
            <Skeleton variant="rectangular" height={140} />
            <CardContent>
              <Skeleton variant="text" height={28} />
              <Skeleton variant="text" width="60%" />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export function LikedAlbumsSection() {
  const { user, token, isLoading } = useAuth();
  const [albums, setAlbums] = useState<LikedAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    if (!token) {
      // Not authenticated: nothing to fetch; login prompt is shown instead.
      setLoading(false);
      setError(false);
      setAlbums([]);
      return;
    }

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await getLikedAlbums(5);
        if (!cancelled) {
          setAlbums(data);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [token, retryToken]);

  const handleRetry = () => setRetryToken(token => token + 1);

  return (
    <Box component="section" sx={{ py: 4 }} aria-labelledby="liked-albums-heading">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Box>
          <Typography id="liked-albums-heading" variant="h4" component="h2" gutterBottom>
            Liked Albums
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Albums our community has liked
          </Typography>
        </Box>
        <Button component={Link} href="/albums" variant="outlined">
          View all
        </Button>
      </Box>

      {isLoading && <LikedAlbumsSkeleton />}

      {!isLoading && !user && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            Log in to see albums the community has liked
          </Typography>
          <Button component={Link} href="/auth/login" variant="contained">
            Log in
          </Button>
        </Box>
      )}

      {!isLoading && user && loading && <LikedAlbumsSkeleton />}

      {!isLoading && user && !loading && error && (
        <Box sx={{ textAlign: 'center', py: 4 }} role="alert">
          <Typography variant="body1" color="error" gutterBottom>
            Unable to load liked albums, try again
          </Typography>
          <Button variant="outlined" onClick={handleRetry}>
            Retry
          </Button>
        </Box>
      )}

      {!isLoading && user && !loading && !error && albums.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body1" color="text.secondary">
            No liked albums yet
          </Typography>
        </Box>
      )}

      {!isLoading && user && !loading && !error && albums.length > 0 && (
        <Grid container spacing={3}>
          {albums.map(album => (
            <Grid item key={album.id} xs={6} md={4}>
              <LikedAlbumCard album={album} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
