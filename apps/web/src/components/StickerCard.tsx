"use client";

import { useState, useEffect } from "react";
import { Sticker } from "@/types/album";
import { useRouter } from "next/navigation";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Box,
  Tooltip,
  IconButton,
} from "@mui/material";
import { Favorite, FavoriteBorder, ContentCopy } from "@mui/icons-material";

interface StickerCardProps {
  sticker: Sticker;
  albumId?: string;
  status?: "have" | "need" | "duplicate";
  onStatusChange?: (
    _stickerId: string,
    _status: "have" | "need" | "duplicate",
  ) => void;
  onClick?: () => void;
  showStatus?: boolean;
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

const STATUS_LABELS = {
  have: "Tengo",
  need: "Necesito",
  duplicate: "Repetido",
} as const;

const STATUS_COLORS = {
  have: "success",
  need: "error",
  duplicate: "info",
} as const;

const STATUS_ICONS = {
  have: Favorite,
  need: FavoriteBorder,
  duplicate: ContentCopy,
} as const;

export default function StickerCard({
  sticker,
  albumId,
  status = "need",
  onStatusChange,
  onClick,
  showStatus = true,
}: StickerCardProps) {
  const router = useRouter();
  const rarityColor = RARITY_COLORS[sticker.rarity] as
    "default" | "warning" | "secondary";
  const statusColor = STATUS_COLORS[status];
  const StatusIcon = STATUS_ICONS[status];

  const [isClicking, setIsClicking] = useState(false);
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

  const handleStatusClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onStatusChange) {
      const statuses: ("have" | "need" | "duplicate")[] = [
        "have",
        "need",
        "duplicate",
      ];
      const currentIndex = statuses.indexOf(status);
      const nextStatus = statuses[(currentIndex + 1) % statuses.length];
      onStatusChange(sticker.id, nextStatus);

      // Trigger click animation if not reduced motion
      if (!prefersReducedMotion) {
        setIsClicking(true);
        setTimeout(() => setIsClicking(false), 150);
      }
    }
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const handleCardClick = () => {
    if (albumId) {
      router.push(`/albums/${albumId}/stickers/${sticker.id}`);
    }
  // Animation styles
  const cardHoverStyles = {
    transition: prefersReducedMotion ? "none" : "transform 200ms ease-out, box-shadow 200ms ease-out",
    "&:hover": {
      transform: "scale(1.02)",
      boxShadow: 3,
      zIndex: 1,
    },
  };

  const clickButtonStyles = {
    transition: prefersReducedMotion ? "none" : "transform 150ms ease-in-out",
    transform: isClicking ? "scale(0.95) rotate(180deg)" : "scale(1)",
  };

  return (
    <Card
      variant="outlined"
      sx={{ height: "100%", display: "flex", flexDirection: "column", cursor: albumId ? "pointer" : "default" }}
      onClick={albumId ? handleCardClick : undefined}
    >
      <CardMedia
        component="img"
        height="140"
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
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          padding: 16,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 1,
          }}
        >
          <Typography variant="caption" fontWeight={600} color="text.secondary">
            #{sticker.number}
          </Typography>
          <Chip
            label={RARITY_LABELS[sticker.rarity]}
            size="small"
            color={rarityColor}
            variant="outlined"
            sx={{ fontSize: "0.625rem", height: 20 }}
          />
        </Box>
        <Typography variant="body2" fontWeight={500} gutterBottom noWrap>
          {sticker.name}
        </Typography>
        {showStatus && (
          <Box
            sx={{
              mt: "auto",
              pt: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Tooltip title={STATUS_LABELS[status]}>
              <Chip
                icon={<StatusIcon fontSize="small" />}
                label={STATUS_LABELS[status]}
                size="small"
                color={statusColor}
                variant="filled"
                sx={{ fontWeight: 500 }}
              />
            </Tooltip>
            {onStatusChange && (
              <IconButton
                size="small"
                onClick={handleStatusClick}
                aria-label={`Cambiar estado de ${sticker.name}`}
                sx={{ p: 0.5, ...clickButtonStyles }}
              >
                <Typography variant="caption" color="text.secondary">
                  ⇄
                </Typography>
              </IconButton>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
