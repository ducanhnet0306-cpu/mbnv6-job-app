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
  return (
    <AppProvider>
      <LayoutApp {...props}>{children}</LayoutApp>
    </AppProvider>
  );
}
