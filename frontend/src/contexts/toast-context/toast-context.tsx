import React, { useMemo, useState, useContext, useCallback, createContext } from 'react';

import { CustomSnackBar } from './custom-snackbar';

import type { AlertColor, OpenToastFn, ToastContextValue } from './types';

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState<AlertColor>('info');
  const [autoHideDuration, setAutoHideDuration] = useState(3000);

  const closeToast = useCallback(() => setOpen(false), []);

  const openToastify: OpenToastFn = useCallback((msg, sev = 'info', ms = 3000) => {
    setMessage(msg);
    setSeverity(sev);
    setAutoHideDuration(ms);
    setOpen(true);
  }, []);

  const value = useMemo<ToastContextValue>(() => ({
    openToastify,
    closeToast,
    success: (msg, ms) => openToastify(msg, 'success', ms),
    info:    (msg, ms) => openToastify(msg, 'info', ms),
    warning: (msg, ms) => openToastify(msg, 'warning', ms),
    error:   (msg, ms) => openToastify(msg, 'error', ms),
  }), [openToastify, closeToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <CustomSnackBar
        open={open}
        handleClose={closeToast}
        message={message}
        severity={severity}
        autoHideDuration={autoHideDuration}
      />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast deve ser usado dentro de um <ToastProvider>.');
  }
  return ctx;
};
