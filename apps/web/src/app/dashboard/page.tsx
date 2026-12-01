'use client';

import { useEffect } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
  const { user, token, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || !token) {
      router.replace('/auth/login');
    }
  }, [user, token, router]);

  if (!user) {
    return <Box sx={{ pt: 4 }}>Loading...</Box>;
  }

  const handleLogout = () => {
    logout();
    router.replace('/auth/login');
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ pt: 2 }}>
        <Typography variant="h3" component="h2" sx={{ mb: 4 }}>
          Welcome, {user.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Your Album Facilito dashboard
        </Typography>
        <Button variant="contained" onClick={handleLogout} sx={{ mt: 2 }}>
          Logout
        </Button>
      </Box>
    </Container>
  );
}
