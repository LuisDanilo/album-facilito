import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TopStickersSection } from '@/components/home/TopStickersSection';
import { getTopStickers, TopSticker } from '@/services/api';

vi.mock('@/services/api', async importOriginal => {
  const actual = await importOriginal<typeof import('@/services/api')>();
  return {
    ...actual,
    getTopStickers: vi.fn(),
  };
});

const mockStickers: TopSticker[] = [
  {
    id: '10',
    number: 10,
    name: 'Golden Cody',
    rarity: 'legendary',
    timesCollected: 42,
    rank: 1,
  },
  {
    id: '5',
    number: 5,
    name: 'Sporty Cody',
    imageUrl: '/sticker-5.jpg',
    rarity: 'rare',
    timesCollected: 30,
    rank: 2,
  },
];

describe('TopStickersSection', () => {
  beforeEach(() => {
    vi.mocked(getTopStickers).mockResolvedValue(mockStickers);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render the section heading and description', async () => {
    render(<TopStickersSection />);
    expect(screen.getByRole('heading', { level: 2, name: /top stickers/i })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/Golden Cody/)).toBeInTheDocument();
    });
  });

  it('should call getTopStickers with default limit and timeframe', async () => {
    render(<TopStickersSection />);
    await waitFor(() => {
      expect(getTopStickers).toHaveBeenCalledWith(5, 'week');
    });
  });

  it('should render sticker name, number, rarity and collection count', async () => {
    render(<TopStickersSection />);
    expect(await screen.findByText('#10 Golden Cody')).toBeInTheDocument();
    expect(screen.getByText('Legendary')).toBeInTheDocument();
    expect(screen.getByText('Collected 42×')).toBeInTheDocument();
    expect(screen.getByText('#5 Sporty Cody')).toBeInTheDocument();
    expect(screen.getByText('Rare')).toBeInTheDocument();
  });

  it('should render a "View all" link to /albums/stickers', async () => {
    render(<TopStickersSection />);
    const link = await screen.findByRole('link', { name: /view all/i });
    expect(link).toHaveAttribute('href', '/albums/stickers');
  });

  it('should show skeletons while loading', () => {
    vi.mocked(getTopStickers).mockReturnValue(new Promise(() => {}));
    render(<TopStickersSection />);
    const loading = screen.getByLabelText('Loading top stickers');
    expect(loading).toBeInTheDocument();
  });

  it('should show an error state with retry and recover on retry', async () => {
    vi.mocked(getTopStickers).mockRejectedValueOnce(new Error('network down'));
    render(<TopStickersSection />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to load top stickers, try again'
    );
    expect(screen.queryByText('Golden Cody')).not.toBeInTheDocument();

    vi.mocked(getTopStickers).mockResolvedValueOnce(mockStickers);
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));
    expect(await screen.findByText(/Golden Cody/)).toBeInTheDocument();
  });

  it('should show an empty state when no stickers are returned', async () => {
    vi.mocked(getTopStickers).mockResolvedValue([]);
    render(<TopStickersSection />);
    expect(await screen.findByText('No top stickers yet')).toBeInTheDocument();
  });
});
