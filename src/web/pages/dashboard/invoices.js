import { Resources } from '@/resources';
import { useEffect } from 'react';

const Invoice = () => {
  useEffect(() => {
    window.location.replace(
      Resources.mbnPages.invoices({ returnUrl: Resources.url.rootUrl })
    );
  }, []);

  return <></>;
};

export default Invoice;
