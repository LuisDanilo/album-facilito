"use client";

import { useState, useEffect, useRef } from "react";
import { Sticker } from "@/types/album";
import {
  Box,
  Typography,
  IconButton,
  Chip,
  Card,
  CardMedia,
  CardContent,
  Grid,
} from "@mui/material";
import { Close, Expand, Favorite, FavoriteBorder, ContentCopy } from "@mui/icons-material";

interface StickerBigScreenProps {
  sticker: Sticker | null;
  isOpen: boolean;
  onClose: () => void;
}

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

export default function StickerBigScreen({
  sticker,
  isOpen,
  onClose,
}: StickerBigScreenProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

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

  // Handle keyboard escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Handle animation state
  useEffect(() => {
    if (isOpen && !prefersReducedMotion) {
      setIsAnimating(true);
      // Animation duration 300ms
      setTimeout(() => setIsAnimating(false), 300);
    } else {
      setIsAnimating(false);
    }
  }, [isOpen, prefersReducedMotion]);

  if (!isOpen || !sticker) {
    return null;
  }

  const rarityColor = RARITY_COLORS[sticker.rarity] as
    "default" | "warning" | "secondary";

  const overlayStyles = {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1300,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(4px)",
    opacity: prefersReducedMotion ? 1 : (isAnimating ? 1 : 1),
    transition: prefersReducedMotion
      ? "none"
      : "opacity 300ms ease-out, background-color 300ms ease-out",
  };

  const cardStyles = {
    maxWidth: 500,
    maxHeight: "90vh",
    width: "90%",
    backgroundColor: "background.paper",
    borderRadius: 2,
    boxShadow: 8,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column" as const,
    transform: prefersReducedMotion || !isAnimating
      ? "scale(1)"
      : "scale(0.95)",
    opacity: prefersReducedMotion || !isAnimating ? 1 : 0,
    transition: prefersReducedMotion
      ? "none"
      : "transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 300ms ease-out",
  };

  const closeButtonStyles = {
    position: "absolute" as const,
    top: 8,
    right: 8,
    zIndex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    color: "white",
    "&:hover": {
      backgroundColor: "rgba(0, 0, 0, 0.7)",
    },
  };

  return (
    <Box
      ref={overlayRef}
      sx={overlayStyles}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="big-screen-title"
    >
      <Card
        sx={cardStyles}
        onClick={(e) => e.stopPropagation()}
      >
        <Box sx={{ position: "relative", p: 1 }}>
          <IconButton
            onClick={onClose}
            sx={closeButtonStyles}
            aria-label="Cerrar vista ampliada"
            size="small"
          >
            <Close fontSize="large" />
          </IconButton>
        </Box>
        <CardMedia
          component="img"
          height="350"
          image={sticker.imageUrl || "/images/sticker-placeholder.jpg"}
          alt={`Sticker ${sticker.number}: ${sticker.name}`}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/sticker-placeholder.jpg";
          }}
          sx={{
            objectFit: "contain",
            backgroundColor: "grey.100",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23E0E0E0'/%3E%3Ctext x='50' y='55' text-anchor='middle' font-size='12' fill='%239E9E9E'%3E#${sticker.number}%3C/text%3E%3C/svg%3E")`,
          }}
        />
        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={2} direction="column">
            <Grid item>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
                <Typography variant="h5" component="h2" fontWeight={700} sx={{ flexGrow: 1 }}>
                  {sticker.name}
                </Typography>
                <Chip
                  label={RARITY_LABELS[sticker.rarity]}
                  color={rarityColor}
                  variant="outlined"
                  size="medium"
                  sx={{ fontWeight: 600 }}
                />
              </Box>
            </Grid>
            <Grid item>
              <Typography variant="h6" color="text.secondary">
                Sticker #{sticker.number}
              </Typography>
            </Grid>
            <Grid item>
              <Typography variant="body1" paragraph>
                Sticker #{sticker.number} del álbum
              </Typography>
            </Grid>
            <Grid item>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, pt: 1 }}>
                <Chip
                  icon={<Expand fontSize="small" />}
                  label="Álbum: Cody 2024"
                  variant="outlined"
                  size="small"
                />
                <Chip
                  icon={
                    sticker.rarity === "legendary"
                      ? <Favorite fontSize="small" color="secondary" />
                      : sticker.rarity === "rare"
                      ? <FavoriteBorder fontSize="small" color="warning" />
                      : <ContentCopy fontSize="small" color="action" />
                  }
                  label={`Rareza: ${RARITY_LABELS[sticker.rarity]}`}
                  variant="outlined"
                  size="small"
                />
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}