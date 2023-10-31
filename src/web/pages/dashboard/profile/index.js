import { Resources } from '@/resources';
import { useEffect } from 'react';

const Profile = () => {
  useEffect(() => {
    window.location.replace(
      Resources.mbnPages.profile({ returnUrl: Resources.url.rootUrl })
    );
  }, []);

  return <></>;
};

export default Profile;
