"use client";

import { useState, useEffect } from "react";
import { Album } from "@/types/album";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
  Box,
} from "@mui/material";
import Link from "next/link";
import { Pets } from "@mui/icons-material";

interface AlbumCardProps {
  album: Album;
  stickerCount?: number;
}

export default function AlbumCard({ album, stickerCount = 0 }: AlbumCardProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check for reduced motion preference on mount
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const progress =
    album.totalStickers > 0 ? (stickerCount / album.totalStickers) * 100 : 0;

  const getRarityColor = (count: number) => {
    if (count === 0) return "default";
    if (count < album.totalStickers * 0.3) return "warning";
    if (count < album.totalStickers * 0.7) return "info";
    return "success";
  };

  // Animation styles
  const cardHoverStyles = {
    transition: prefersReducedMotion ? "none" : "box-shadow 200ms ease-out, transform 200ms ease-out",
    "&:hover": {
      boxShadow: 4,
      transform: "translateY(-4px)",
    },
  };

  return (
    <Card
      component={Link}
      href={`/albums/${album.id}`}
      variant="outlined"
      sx={{ ...cardHoverStyles }}
    >
      <CardMedia
        component="img"
        height="180"
        image={album.imageUrl || "/images/album-placeholder.jpg"}
        alt={album.name}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = "/images/album-placeholder.jpg";
        }}
        sx={{
          objectFit: "cover",
          backgroundColor: "primary.light",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='30' fill='%232E7D32' opacity='0.1'/%3E%3C/svg%3E")`,
        }}
      />
      <Box sx={{ position: "absolute", top: 12, right: 12, zIndex: 1 }}>
        <Chip
          icon={<Pets fontSize="small" />}
          label={`${stickerCount}/${album.totalStickers}`}
          size="small"
          variant="outlined"
          color={getRarityColor(stickerCount)}
          sx={{ fontWeight: 600 }}
        />
      </Box>
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom noWrap>
          {album.name}
        </Typography>
        {album.description && (
          <Typography variant="body2" color="text.secondary" paragraph>
            {album.description}
          </Typography>
        )}
        <Box sx={{ mt: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Progreso
            </Typography>
            <Typography variant="caption" fontWeight={600} color="primary.main">
              {Math.round(progress)}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
