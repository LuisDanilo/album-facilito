'use client';

import React from 'react';
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  LinearProgress,
  Typography,
} from '@mui/material';
import Link from 'next/link';

type Album = {
  id: string;
  name: string;
  description?: string;
  totalStickers: number;
  imageUrl?: string;
  // we could calculate progress based on stickers have count, placeholder for now
  progress: number;
};

interface Props {
  album: Album;
}

export const AlbumCard: React.FC<Props> = ({ album }) => (
  <Card sx={{ maxWidth: 345 }}>
    <CardActionArea component={Link} href={`/albums/${album.id}`}>
      {album.imageUrl && (
        <CardMedia component="img" height="140" image={album.imageUrl} alt={album.name} />
      )}
      <CardContent>
        <h5>{album.name}</h5>
        <Typography variant="body2" color="text.secondary">
          {album.description}
        </Typography>
        <LinearProgress variant="determinate" value={album.progress} sx={{ mt: 2 }} />
      </CardContent>
    </CardActionArea>
  </Card>
);
