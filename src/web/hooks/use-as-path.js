'use client';

import { useEffect, useState } from 'react';

/**
 * Universal hook that returns the current path with query params (asPath)
 * Works with both App Router and Pages Router
 * @returns {string} Current path with query string (e.g., '/posts?id=123')
 */
export function useAsPath() {
  const [asPath, setAsPath] = useState('');

  useEffect(() => {
    // Try App Router first
    try {
      const { usePathname, useSearchParams } = require('next/navigation');
      const pathname = usePathname();
      const searchParams = useSearchParams();
      const search = searchParams.toString();
      const fullPath = search ? `${pathname}?${search}` : pathname;
      setAsPath(fullPath);
      return;
    } catch (error) {
      // App Router not available, continue to Pages Router
    }

    // Try Pages Router
    try {
      const { useRouter } = require('next/router');
      const router = useRouter();
      if (router?.asPath) {
        setAsPath(router.asPath);
        return;
      }
    } catch (error) {
      // Pages Router not available, use fallback
    }

    // Fallback to browser API
    if (typeof window !== 'undefined') {
      const fullPath =
        window.location.pathname +
        window.location.search +
        window.location.hash;
      setAsPath(fullPath);
    }
  }, []);

  return asPath;
}
