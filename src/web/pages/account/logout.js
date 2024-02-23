import { Constant, Resources } from 'resources';
import { useEffect } from 'react';
import { storage } from '@/browser/storage';
import useLogoutBroadcast from '@/hooks/use-logout-broadcast';
import { useRouter } from 'next/router';

const Logout = () => {
  const router = useRouter();

  const dispatchLogoutBroadcast = useLogoutBroadcast();

  useEffect(() => {
    if (!router.isReady) return;

    storage.removeCache(Constant.storageKey.token);
    dispatchLogoutBroadcast();

    const timeout = setTimeout(() => {
      onLogoutSuccess();
    }, 500);

    return () => clearTimeout(timeout);
  }, [router]);

  const onLogoutSuccess = () => {
    if (router.query.returnUrl) {
      const returnUrl = new URL(decodeURIComponent(router.query.returnUrl));
      if (returnUrl.host != window.location.host) {
        window.location.href = returnUrl.toString();
      } else if (returnUrl.pathname == router.pathname) {
        window.location.href = Resources.url.rootUrl;
      } else {
        window.location.href = returnUrl.toString();
      }
    } else {
      window.location.href = Resources.url.rootUrl;
    }
  };

  return <></>;
};

export default Logout;
