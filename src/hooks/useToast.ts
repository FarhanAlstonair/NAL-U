import { useToastContext } from '../components/toast/ToastProvider';

export const useToast = () => {
  const { add } = useToastContext();

  return {
    success: (message: string, timeout?: number) => 
      add({ type: 'success', message, timeout }),
    error: (message: string, timeout?: number) => 
      add({ type: 'error', message, timeout }),
    info: (message: string, timeout?: number) => 
      add({ type: 'info', message, timeout }),
    warn: (message: string, timeout?: number) => 
      add({ type: 'warn', message, timeout }),
  };
};