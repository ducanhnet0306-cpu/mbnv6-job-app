import { Resources } from '@/resources';
import { useEffect } from 'react';

const Deposit = () => {
  useEffect(() => {
    window.location.replace(
      Resources.mbnPages.deposit({ returnUrl: Resources.url.rootUrl })
    );
  }, []);

  return <></>;
};

export default Deposit;
