import { render, screen } from '@testing-library/react';
import { AlbumCard } from '@/components/AlbumCard';

describe('AlbumCard', () => {
  const mockAlbum = {
    id: '1',
    name: "Cody's Sticker Album",
    description: 'Album de stickers de Cody',
    totalStickers: 100,
    imageUrl: '/cody-album-cover.jpg',
    progress: 15,
  };

  beforeEach(() => {
    render(<AlbumCard album={mockAlbum} />);
  });

  it('should render album name', () => {
    const nameElement = screen.getByRole('heading', { level: 5 });
    expect(nameElement).toHaveTextContent("Cody's Sticker Album");
  });

  it('should render album description', () => {
    const description = screen.getByText('Album de stickers de Cody');
    expect(description).toBeInTheDocument();
  });

  it('should render progress bar', () => {
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
  });

  it('should be a link to album detail page', () => {
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/albums/1');
  });
});
