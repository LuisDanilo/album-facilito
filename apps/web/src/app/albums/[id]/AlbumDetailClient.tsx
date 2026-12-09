"use client";

import { useState } from "react";
import Image from "next/image";
import { Container, Box, Typography, Button } from "@mui/material";
import { Album, Sticker } from "@/types/album";
import StickerGrid from "@/components/StickerGrid";
import { ShareButton } from "@/components/ShareButton";
import StickerBigScreen from "@/components/StickerBigScreen";

interface AlbumDetailClientProps {
  album: Album;
  stickers: Sticker[];
}

export default function AlbumDetailClient({
  album,
  stickers,
}: AlbumDetailClientProps) {
  const [bigScreenSticker, setBigScreenSticker] = useState<Sticker | null>(null);
  const [isBigScreenOpen, setIsBigScreenOpen] = useState(false);

  const handleStickerClick = (sticker: Sticker) => {
    setBigScreenSticker(sticker);
    setIsBigScreenOpen(true);
  };

  const handleBigScreenClose = () => {
    setIsBigScreenOpen(false);
    // Small delay to allow closing animation
    setTimeout(() => setBigScreenSticker(null), 300);
  };

  if (!album) {
    return (
      <Box sx={{ py: 4, textAlign: "center" }}>
        <Typography variant="body1" color="text.error">
          Álbum no encontrado
        </Typography>
      </Box>
    );
  }

  const shareUrl = `${window.location.origin}/albums/${album.id}`;
  const shareTitle = album.name;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2, justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box sx={{ mr: 2 }}>
              <Image
                src={album.imageUrl || "/images/album-default.jpg"}
                alt={album.name}
                width={100}
                height={100}
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Box>
              <Typography variant="h2" component="h1">
                {album.name}
              </Typography>
              {album.description && (
                <Typography variant="body1" color="text.secondary" paragraph>
                  {album.description}
                </Typography>
              )}
            </Box>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ShareButton shareUrl={shareUrl} shareTitle={shareTitle} size="medium" />
            <Button
              variant="contained"
              color="primary"
              component="a"
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ marginTop: 1 }}
            >
              ← Volver a álbumes
            </Button>
          </Box>
          <Button
            variant="contained"
            color="primary"
            component="a"
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ marginTop: 1 }}
          >
            ← Volver a álbumes
          </Button>
        </Box>
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" component="h3">
          Colección de stickers ({stickers.length})
        </Typography>
        {stickers.length === 0 && (
          <Typography variant="body1" color="text.secondary">
            No hay stickers disponibles para este álbum
          </Typography>
        )}
        <StickerGrid
          stickers={stickers}
          onStickerClick={handleStickerClick}
        />
      </Box>
    </Container>

    <StickerBigScreen
      sticker={bigScreenSticker}
      isOpen={isBigScreenOpen}
      onClose={handleBigScreenClose}
    />
    </>
  );
}
