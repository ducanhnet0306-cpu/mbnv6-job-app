import { Resources } from '@/resources';
import { useEffect } from 'react';

const Transaction = () => {
  useEffect(() => {
    window.location.replace(
      Resources.mbnPages.transactions({ returnUrl: Resources.url.rootUrl })
    );
  }, []);

  return <></>;
};

export default Transaction;
