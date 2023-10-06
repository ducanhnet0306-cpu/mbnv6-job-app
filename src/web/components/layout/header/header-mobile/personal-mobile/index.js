import { PersonalWrapper, HeaderWrapper } from './style';
import { Logo } from 'components/layout/header/header-top/style';
import { SplitLine } from '@/components/common';
import { jobseekerServices } from '@/services';
import { useEffect, useState } from 'react';
import PersonalMenu from '@/components/common/personal-menu';

const PersonalMobile = ({
  showPersonal,
  setShowPersonal,
  menuConfig,
  authorized,
  self,
  config
}) => {
  const [jobseeker, setJobseeker] = useState(null);

  useEffect(() => {
    if (authorized) {
      getJobseeker();
    }
  }, [authorized]);

  const getJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
    }
  };

  return (
    <PersonalWrapper showPersonal={showPersonal}>
      <HeaderWrapper
        onClick={() => {
          setShowPersonal(false);
        }}
        config={config}
      >
        <Logo />
      </HeaderWrapper>

      <SplitLine heightMobile={1} />

      <PersonalMenu
        self={self}
        authorized={authorized}
        jobseeker={jobseeker}
        menuConfig={menuConfig}
      />
    </PersonalWrapper>
  );
};

export default PersonalMobile;
