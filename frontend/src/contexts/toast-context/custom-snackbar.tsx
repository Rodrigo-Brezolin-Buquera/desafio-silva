import { Alert, Snackbar } from '@mui/material';

import type { AlertColor } from './types';

type CustomSnackbarProps = {
  open: boolean;
  handleClose: () => void;
  message: string;
  severity?: AlertColor;
  autoHideDuration?: number;
};

const getBackgroundColor = (severity: AlertColor) => {
  switch (severity) {
    case 'error':   return '#d6636dff';
    case 'warning': return '#f0d785ff';
    case 'success': return '#6fc79fff';
    case 'info':
    default:        return '#ace3f0ff';
  }
};

export const CustomSnackBar = ({
  open,
  handleClose,
  severity = 'info',
  message = '',
  autoHideDuration = 3000,
}: CustomSnackbarProps) => {
  const backgroundColor = getBackgroundColor(severity);

  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert onClose={handleClose} severity={severity} sx={{ backgroundColor }}>
        {message}
      </Alert>
    </Snackbar>
  );
};
