'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Hook này dùng để custom lại nút back trên trình duyệt.
const useCustomBack = (condition: boolean, url: string) => {
  const router = useRouter();

  useEffect(() => {
    if (!condition) return;
    // push state để intercept back
    window.history.pushState(null, '', window.location.href);

    const handlePopState = () => {
      router.replace(url);
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [condition, url, router]);
};

export default useCustomBack;
