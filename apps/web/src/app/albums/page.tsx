'use client';

import Link from 'next/link';
import { Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';

export default function AlbumsPage() {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Albums
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Browse all available albums
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Cody&apos;s First Album
              </Typography>
              <Typography variant="body2" color="text.secondary">
                A collection of Cody&apos;s best moments
              </Typography>
              <Button variant="contained" component={Link} href="/albums/1">
                View Album
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
