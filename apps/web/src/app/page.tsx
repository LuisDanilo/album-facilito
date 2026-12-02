import { Suspense } from 'react';
import { Grid, Typography, Container, CircularProgress, Box, Divider } from '@mui/material';
import { AlbumCard } from '@/components/AlbumCard';
import { TopStickersSection } from '@/components/home/TopStickersSection';
import { LikedAlbumsSection } from '@/components/home/LikedAlbumsSection';
import { fetchAlbums, Album } from '@/services/api';

export const dynamic = 'force-dynamic';

async function getAlbums(): Promise<Album[]> {
  try {
    return await fetchAlbums();
  } catch {
    return [];
  }
}

function AlbumGrid({ albums }: { albums: Album[] }) {
  if (albums.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h5" color="text.secondary">
          No albums available yet
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={4}>
      {albums.map(album => (
        <Grid item key={album.id} xs={12} sm={6} md={4} lg={3}>
          <AlbumCard
            album={{
              ...album,
              progress: 15, // placeholder, will be calculated from user collection
            }}
          />
        </Grid>
      ))}
    </Grid>
  );
}

export default async function HomePage() {
  const albums = await getAlbums();

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ mb: 4 }}>
        Cody&apos;s Sticker Albums
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        Browse and track your sticker collections
      </Typography>
      <Suspense fallback={<CircularProgress sx={{ mx: 'auto', my: 4 }} />}>
        <AlbumGrid albums={albums} />
      </Suspense>
      <Divider sx={{ my: 2 }} />
      <TopStickersSection />
      <LikedAlbumsSection />
    </Container>
  );
}
