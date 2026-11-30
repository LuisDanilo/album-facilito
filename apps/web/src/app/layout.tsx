import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider } from '@/components/ThemeProvider';
import { CssBaseline } from '@mui/material';

export const metadata: Metadata = {
  title: 'Album Facilito',
  description: 'Manage your Cody sticker albums',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AppRouterCacheProvider options={{ key: 'mui' }}>
          <ThemeProvider>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
