import { fetchAlbum, fetchStickers } from "@/services/api";
import AlbumDetailClient from "./AlbumDetailClient";

interface AlbumDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AlbumDetailPage({
  params,
}: AlbumDetailPageProps) {
  const { id } = await params;

  const [album, stickers] = await Promise.all([
    fetchAlbum(id),
    fetchStickers(id),
  ]);

  return <AlbumDetailClient album={album} stickers={stickers} />;
}
