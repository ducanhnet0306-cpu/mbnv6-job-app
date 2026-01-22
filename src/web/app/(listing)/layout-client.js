'use client';
import { AppProvider } from '@/context';
import LayoutApp from '../components/layout';
export default function LayoutClient(props) {
  return (
    <AppProvider>
      <LayoutApp {...props}>{props.children}</LayoutApp>{' '}
    </AppProvider>
  );
}
