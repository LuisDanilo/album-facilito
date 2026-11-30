'use client';

import React, { useTransition } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  Box,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useRouter } from 'next/navigation';

type Sticker = {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
};

type StickerStatus = 'have' | 'need' | 'duplicate';

interface Props {
  sticker: Sticker;
  status: StickerStatus;
  onStatusChange: (stickerId: string, status: StickerStatus) => void;
}

const rarityColors = {
  common: 'default',
  rare: 'info',
  legendary: 'warning',
} as const;

export const StickerCard: React.FC<Props> = ({ sticker, status, onStatusChange }) => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleStatusChange = (newStatus: StickerStatus) => {
    startTransition(() => {
      onStatusChange(sticker.id, newStatus);
    });
  };

  const handleViewDetails = () => {
    router.push(`/albums/${sticker.albumId}/stickers/${sticker.id}`);
  };

  const statusConfig = {
    have: { icon: <FavoriteIcon color="primary" />, label: 'Have', color: 'success' as const },
    need: { icon: <FavoriteBorderIcon color="action" />, label: 'Need', color: 'default' as const },
    duplicate: {
      icon: <ContentCopyIcon color="warning" />,
      label: 'Duplicate',
      color: 'warning' as const,
    },
  };

  const statuses: StickerStatus[] = ['have', 'need', 'duplicate'];

  return (
    <Card sx={{ maxWidth: 200, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="140"
        image={sticker.imageUrl || `/placeholder-sticker-${sticker.number}.jpg`}
        alt={sticker.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          #{sticker.number}
        </Typography>
        <Typography variant="h6" component="div">
          {sticker.name}
        </Typography>
        <Chip
          label={sticker.rarity}
          size="small"
          color={rarityColors[sticker.rarity]}
          sx={{ mt: 1, mb: 1 }}
        />
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {statuses.map(s => (
            <Tooltip key={s} title={statusConfig[s].label}>
              <IconButton
                size="small"
                color={status === s ? statusConfig[s].color : 'default'}
                disabled={isPending}
                onClick={() => handleStatusChange(s)}
                aria-label={statusConfig[s].label}
              >
                {statusConfig[s].icon}
              </IconButton>
            </Tooltip>
          ))}
        </Box>
        <IconButton
          size="small"
          onClick={handleViewDetails}
          aria-label="View sticker details"
          sx={{ mt: 'auto', alignSelf: 'flex-end' }}
        >
          <Typography variant="caption">Details</Typography>
        </IconButton>
      </CardContent>
    </Card>
  );
};
