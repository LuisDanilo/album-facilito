import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { LikedAlbumsSection } from '@/components/home/LikedAlbumsSection';
import { getLikedAlbums, LikedAlbum } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

vi.mock('@/services/api', async importOriginal => {
  const actual = await importOriginal<typeof import('@/services/api')>();
  return {
    ...actual,
    getLikedAlbums: vi.fn(),
  };
});

vi.mock('@/context/AuthContext', async importOriginal => {
  const actual = await importOriginal<typeof import('@/context/AuthContext')>();
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

const mockAlbums: LikedAlbum[] = [
  {
    id: '1',
    name: "Cody's Sticker Album",
    totalStickers: 100,
    timesLiked: 12,
    rank: 1,
  },
  {
    id: '2',
    name: 'Beach Trip Album',
    imageUrl: '/album-2.jpg',
    totalStickers: 50,
    timesLiked: 8,
    rank: 2,
  },
];

const mockAuth = (overrides: Record<string, unknown> = {}) => {
  vi.mocked(useAuth).mockReturnValue({
    user: null,
    token: null,
    isLoading: false,
    login: vi.fn(),
    signup: vi.fn(),
    logout: vi.fn(),
    ...overrides,
  } as ReturnType<typeof useAuth>);
};

describe('LikedAlbumsSection', () => {
  beforeEach(() => {
    mockAuth({ user: { id: 'user-1', email: 'u1@test.com', name: 'User 1' }, token: 'jwt-token' });
    vi.mocked(getLikedAlbums).mockResolvedValue(mockAlbums);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render the section heading and description', async () => {
    render(<LikedAlbumsSection />);
    expect(screen.getByRole('heading', { level: 2, name: /liked albums/i })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText("Cody's Sticker Album")).toBeInTheDocument();
    });
  });

  it('should render album name, like count and sticker count', async () => {
    render(<LikedAlbumsSection />);
    expect(await screen.findByText("Cody's Sticker Album")).toBeInTheDocument();
    expect(screen.getByText('12 likes')).toBeInTheDocument();
    expect(screen.getByText('100 stickers')).toBeInTheDocument();
    expect(screen.getByText('Beach Trip Album')).toBeInTheDocument();
    expect(screen.getByText('8 likes')).toBeInTheDocument();
  });

  it('should render a "View all" link to /albums', async () => {
    render(<LikedAlbumsSection />);
    const link = await screen.findByRole('link', { name: /view all/i });
    expect(link).toHaveAttribute('href', '/albums');
  });

  it('should show a login prompt when not authenticated and not fetch data', async () => {
    mockAuth();
    render(<LikedAlbumsSection />);
    expect(
      await screen.findByText(/log in to see albums the community has liked/i)
    ).toBeInTheDocument();
    const loginLink = screen.getByRole('link', { name: /log in/i });
    expect(loginLink).toHaveAttribute('href', '/auth/login');
    expect(getLikedAlbums).not.toHaveBeenCalled();
  });

  it('should show skeletons while loading with an authenticated user', () => {
    mockAuth({ user: { id: 'user-1', email: 'u1@test.com', name: 'User 1' }, token: 'jwt-token' });
    vi.mocked(getLikedAlbums).mockReturnValue(new Promise(() => {}));
    render(<LikedAlbumsSection />);
    expect(screen.getByLabelText('Loading liked albums')).toBeInTheDocument();
  });

  it('should show an error state with retry and recover on retry', async () => {
    vi.mocked(getLikedAlbums).mockRejectedValueOnce(new Error('network down'));
    render(<LikedAlbumsSection />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to load liked albums, try again'
    );
    expect(screen.queryByText("Cody's Sticker Album")).not.toBeInTheDocument();

    vi.mocked(getLikedAlbums).mockResolvedValueOnce(mockAlbums);
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));
    expect(await screen.findByText("Cody's Sticker Album")).toBeInTheDocument();
  });

  it('should show an empty state when no liked albums are returned', async () => {
    vi.mocked(getLikedAlbums).mockResolvedValue([]);
    render(<LikedAlbumsSection />);
    expect(await screen.findByText('No liked albums yet')).toBeInTheDocument();
  });
});
