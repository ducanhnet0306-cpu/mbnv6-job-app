import { Resources } from '@/resources';
import { useEffect } from 'react';

const ChangePassword = () => {
  useEffect(() => {
    window.location.replace(
      Resources.mbnPages.changePassword({ returnUrl: Resources.url.rootUrl })
    );
  }, []);

  return <></>;
};

export default ChangePassword;
