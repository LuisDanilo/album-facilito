"use client";

import { Container, Box, Typography, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { fetchAlbums } from "@/services/api";
import { Album } from "@/types/album";
import AlbumCard from "@/components/AlbumCard";

export default function HomePage() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlbums()
      .then((data) => {
        setAlbums(data);
        setLoading(false);
      })
      .catch((error) => {
        // eslint-disable-next-line no-console
        console.error("Error fetching albums:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ py: 4, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Cargando álbumes...
        </Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
          Álbumes de Cody
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Explora la colección de stickers de Cody
        </Typography>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
        {albums.map((album) => (
          <AlbumCard key={album.id} album={{ ...album, progress: album.progress ?? 0 }} />
        ))}
      </Box>

      <Button
        variant="contained"
        color="primary"
        href="/albums"
        sx={{ mt: 4, display: albums.length > 0 ? "block" : "none" }}
      >
        Ver todos los álbumes
      </Button>
    </Container>
  );
}
