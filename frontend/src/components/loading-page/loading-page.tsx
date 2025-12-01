import React from 'react';

import {
  Box,
  Container,
  Typography,
  CircularProgress
} from '@mui/material';

interface LoadingPageProps {
  title: string;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  disablePadding?: boolean;
  loadingSize?: number;
  subtitle?: string;
}

export const LoadingPage: React.FC<LoadingPageProps> = ({
  title,
  maxWidth = 'xl',
  disablePadding = false,
  loadingSize = 40,
  subtitle
}) => (
    <Container
      maxWidth={maxWidth}
      disableGutters={disablePadding}
      sx={{ py: disablePadding ? 0 : 3 }}
    >
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 3 } }}>
        {title}
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          gap: 2
        }}
      >
        <CircularProgress size={loadingSize} />
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
    </Container>
  );
