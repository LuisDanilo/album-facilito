"use client";

import Image from "next/image";
import { Container, Box, Typography, Button, Chip, Card, CardMedia, CardContent } from "@mui/material";
import { Album, Sticker } from "@/types/album";
import { ShareButton } from "@/components/ShareButton";

interface StickerDetailClientProps {
  album: Album;
  sticker: Sticker;
}

export default function StickerDetailClient({
  album,
  sticker,
}: StickerDetailClientProps) {
  if (!album || !sticker) {
    return (
      <Box sx={{ py: 4, textAlign: "center" }}>
        <Typography variant="body1" color="text.error">
          Sticker no encontrado
        </Typography>
      </Box>
    );
  }

  const shareUrl = `${window.location.origin}/albums/${album.id}/stickers/${sticker.id}`;
  const shareTitle = `${sticker.name} - ${album.name}`;

  const RARITY_COLORS = {
    common: "default",
    rare: "warning",
    legendary: "secondary",
  } as const;

  const RARITY_LABELS = {
    common: "Común",
    rare: "Raro",
    legendary: "Legendario",
  } as const;

  const rarityColor = RARITY_COLORS[sticker.rarity] as "default" | "warning" | "secondary";

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2, justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
            <Box sx={{ mr: 2 }}>
              <Image
                src={album.imageUrl || "/images/album-default.jpg"}
                alt={album.name}
                width={80}
                height={80}
                style={{ objectFit: "cover", borderRadius: 8 }}
              />
            </Box>
            <Box>
              <Typography variant="body1" color="text.secondary" component="span">
                Álbum:
              </Typography>
              <Typography variant="h5" component="h2" sx={{ mt: 0.5 }}>
                {album.name}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ShareButton shareUrl={shareUrl} shareTitle={shareTitle} size="medium" />
            <Button
              variant="outlined"
              color="primary"
              component="a"
              href={`/albums/${album.id}`}
            >
              ← Volver al álbum
            </Button>
          </Box>
        </Box>
      </Box>

      <Card sx={{ maxWidth: 500, mx: "auto" }}>
        <CardMedia
          component="img"
          height="300"
          image={sticker.imageUrl || "/images/sticker-placeholder.jpg"}
          alt={`Sticker ${sticker.number}: ${sticker.name}`}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/sticker-placeholder.jpg";
          }}
          sx={{
            objectFit: "cover",
            backgroundColor: "grey.100",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23E0E0E0'/%3E%3Ctext x='50' y='55' text-anchor='middle' font-size='12' fill='%239E9E9E'%3E#${sticker.number}%3C/text%3E%3C/svg%3E")`,
          }}
        />
        <CardContent sx={{ px: 3, pb: 3 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
            <Typography variant="h6" component="h3">
              {sticker.name}
            </Typography>
            <Chip
              label={RARITY_LABELS[sticker.rarity]}
              size="medium"
              color={rarityColor}
              variant="outlined"
            />
          </Box>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Número
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                #{sticker.number}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Álbum
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {album.name}
              </Typography>
            </Box>
          </Box>
          {album.description && (
            <Box sx={{ mt: 3, pt: 2, borderTop: 1, borderColor: "divider" }}>
              <Typography variant="body2" color="text.secondary">
                {album.description}
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}