import { Resources } from '@/resources';
import { useEffect } from 'react';

const Profile = () => {
  useEffect(() => {
    window.location.replace(Resources.mbnPages.profile);
  }, []);

  return <></>;
};

export default Profile;
