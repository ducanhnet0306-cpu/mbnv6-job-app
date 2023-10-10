import { Resources } from '@/resources';
import { useEffect } from 'react';

const ChangePassword = () => {
  useEffect(() => {
    window.location.replace(Resources.mbnPages.changePassword);
  }, []);

  return <></>;
};

export default ChangePassword;
