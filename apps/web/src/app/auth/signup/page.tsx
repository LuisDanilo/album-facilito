'use client';

import { useState, type FormEvent } from 'react';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { signup } = useAuth();

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await signup(email, password, name);
      router.push('/onboarding');
    } catch {
      setError('Could not create the account. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4, p: 4 }}>
      <Box sx={{ pt: 2 }}>
        <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
          Create Account
        </Typography>
        <form onSubmit={handleSignup}>
          <TextField
            label="Name"
            fullWidth
            value={name}
            onChange={event => setName(event.target.value)}
            margin="normal"
            required
          />
          <TextField
            label="Email"
            type="email"
            fullWidth
            value={email}
            onChange={event => setEmail(event.target.value)}
            margin="normal"
            required
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            value={password}
            onChange={event => setPassword(event.target.value)}
            margin="normal"
            required
            inputProps={{ minLength: 6 }}
          />
          {error && (
            <Typography color="error" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
          <Button type="submit" fullWidth variant="contained" disabled={loading} sx={{ mt: 2 }}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </Button>
        </form>
        <Typography variant="body2" sx={{ mt: 2 }}>
          Already have an account? <Link href="/auth/login">Log in</Link>
        </Typography>
      </Box>
    </Container>
  );
}
