'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface Props {
  needConfirmChangeUrl: boolean;
  URL_WHITE_LIST: string[];
  setOpenWarningChangeUrl: (value: boolean) => void;
  setUrlToChange: (url: string) => void;
}

export default function useNavigationGuard({
  needConfirmChangeUrl,
  URL_WHITE_LIST,
  setOpenWarningChangeUrl,
  setUrlToChange
}: Props) {
  const router = useRouter();
  const allowNavigationRef = useRef(false);
  const beforeUnloadRef = useRef<((e: BeforeUnloadEvent) => void) | null>(null);

  const validateUrl = (url: string) =>
    URL_WHITE_LIST.some(u => url.includes(u));

  useEffect(() => {
    // ================= LINK CLICK GUARD =================
    const handleLinkClick = (e: MouseEvent) => {
      if (!needConfirmChangeUrl || allowNavigationRef.current) return;

      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor?.href) return;

      const urlObj = new URL(anchor.href);

      // chỉ chặn link nội bộ
      if (urlObj.origin !== window.location.origin) return;

      const path = urlObj.pathname + urlObj.search;

      if (!validateUrl(path)) {
        e.preventDefault();
        e.stopPropagation();
        setUrlToChange(path);
        setOpenWarningChangeUrl(true);
      }
    };

    document.addEventListener('click', handleLinkClick, true);

    return () => document.removeEventListener('click', handleLinkClick, true);
  }, [needConfirmChangeUrl]);

  useEffect(() => {
    // ================= ROUTER PUSH GUARD =================
    const originalPush = router.push;
    const originalReplace = router.replace;
    const originalBack = router.back;

    router.push = (url: string, options?: any) => {
      if (
        needConfirmChangeUrl &&
        !allowNavigationRef.current &&
        !validateUrl(url)
      ) {
        setUrlToChange(url);
        setOpenWarningChangeUrl(true);
        return;
      }

      allowNavigationRef.current = false;
      originalPush(url, options);
    };

    router.replace = (url: string, options?: any) => {
      if (
        needConfirmChangeUrl &&
        !allowNavigationRef.current &&
        !validateUrl(url)
      ) {
        setUrlToChange(url);
        setOpenWarningChangeUrl(true);
        return;
      }

      allowNavigationRef.current = false;
      originalReplace(url, options);
    };

    router.back = () => {
      if (needConfirmChangeUrl && !allowNavigationRef.current) {
        setUrlToChange(document.referrer || '/');
        setOpenWarningChangeUrl(true);
        return;
      }

      allowNavigationRef.current = false;
      originalBack();
    };

    return () => {
      router.push = originalPush;
      router.replace = originalReplace;
      router.back = originalBack;
    };
  }, [needConfirmChangeUrl]);

  useEffect(() => {
    beforeUnloadRef.current = (event: BeforeUnloadEvent) => {
      if (!needConfirmChangeUrl || allowNavigationRef.current) return;
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', beforeUnloadRef.current);
    return () =>
      window.removeEventListener('beforeunload', beforeUnloadRef.current!);
  }, [needConfirmChangeUrl]);

  // ================= CONFIRM FUNCTION =================
  const confirmNavigation = (url: string) => {
    allowNavigationRef.current = true;
    if (beforeUnloadRef.current) {
      window.removeEventListener('beforeunload', beforeUnloadRef.current);
    }
    router.push(url);
  };

  return { confirmNavigation };
}
