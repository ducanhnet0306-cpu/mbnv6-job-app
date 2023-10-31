import { Resources } from '@/resources';
import { useEffect } from 'react';

const Coupon = () => {
  useEffect(() => {
    window.location.replace(
      Resources.mbnPages.coupon({ returnUrl: Resources.url.rootUrl })
    );
  }, []);

  return <></>;
};

export default Coupon;
