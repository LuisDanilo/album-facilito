"use client";

import { Grid } from "@mui/material";
import { Sticker } from "@/types/album";
import StickerCard from "./StickerCard";

interface StickerGridProps {
  stickers: Sticker[];
  albumId?: string;
  status?: "have" | "need" | "duplicate";
  onStatusChange?: (
    _stickerId: string,
    _status: "have" | "need" | "duplicate",
  ) => void;
  onStickerClick?: (_sticker: Sticker) => void;
}

export default function StickerGrid({
  stickers,
  albumId,
  status = "need",
  onStatusChange,
  onStickerClick,
}: StickerGridProps) {
  const columns = window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;

  return (
    <Grid container spacing={2} sx={{ py: 3 }}>
      {stickers.map((sticker) => (
        <Grid item key={sticker.id} xs={12} sm={6} md={4} lg={columns}>
          <StickerCard
            sticker={sticker}
            albumId={albumId}
            status={status}
            onStatusChange={onStatusChange}
            onClick={() => onStickerClick?.(sticker)}
          />
        </Grid>
      ))}
    </Grid>
  );
}
