import { fetchAlbum, fetchSticker } from "@/services/api";
import StickerDetailClient from "./StickerDetailClient";

interface StickerDetailPageProps {
  params: Promise<{ id: string; stickerId: string }>;
}

export default async function StickerDetailPage({
  params,
}: StickerDetailPageProps) {
  const { id, stickerId } = await params;

  const [album, sticker] = await Promise.all([
    fetchAlbum(id),
    fetchSticker(id, stickerId),
  ]);

  return <StickerDetailClient album={album} sticker={sticker} />;
}