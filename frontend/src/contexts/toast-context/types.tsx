export type AlertColor = 'error' | 'warning' | 'info' | 'success';


export type OpenToastFn = (message: string, severity?: AlertColor, autoHideDurationMs?: number) => void;

export type ToastContextValue = {
  openToastify: OpenToastFn;
  closeToast: () => void;
  success: (msg: string, ms?: number) => void;
  info:    (msg: string, ms?: number) => void;
  warning: (msg: string, ms?: number) => void;
  error:   (msg: string, ms?: number) => void;
};
