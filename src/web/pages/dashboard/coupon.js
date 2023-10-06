import { Resources } from '@/resources';
import { useEffect } from 'react';

const Coupon = () => {
  useEffect(() => {
    window.location.replace(Resources.mbnPages.coupon);
  }, []);

  return <></>;
};

export default Coupon;
