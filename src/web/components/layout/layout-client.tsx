'use client';

import { PropsWithChildren, useEffect } from 'react';
import { AppProvider } from '@/context';
import LayoutApp from '@/components/layout/layout-app';

interface LayoutClientProps {
  // Thêm các props khác nếu có
}

export default function LayoutClient({
  children,
  ...props
}: PropsWithChildren<LayoutClientProps>) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const url = new URL(window.location.href);
    const key = url.searchParams.get('key');

    if (key) {
      localStorage.setItem('auth_request_key', key);

      url.searchParams.delete('key');
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  return (
    <AppProvider>
      <LayoutApp {...props}>{children}</LayoutApp>
    </AppProvider>
  );
}
