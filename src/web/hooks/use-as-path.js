'use client';

import { usePathname, useSearchParams } from 'next/navigation';

/**
 * Universal hook that returns the current path with query params (asPath)
 * Works with both App Router and Pages Router
 * @returns {string} Current path with query string (e.g., '/posts?id=123')
 */
export function useAsPath() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const asPath =
    pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');

  return asPath;
}
