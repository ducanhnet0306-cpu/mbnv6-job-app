import { PersonalWrapper, HeaderWrapper } from './style';
import { Logo } from 'components/layout/header/header-top/style';
import { SplitLine } from '@/components/common';
import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';

const PersonalMobile = ({
  showPersonal,
  setShowPersonal,
  menuConfig,
  authorized,
  self,
  config,
  jobConfig,
  citiesConfig
}) => {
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

      <JobseekerCard
        self={self}
        authorized={authorized}
        jobConfig={jobConfig}
        citiesConfig={citiesConfig}
      />

      <PersonalMenu
        self={self}
        authorized={authorized}
        menuConfig={menuConfig}
        config={config}
      />
    </PersonalWrapper>
  );
};

export default PersonalMobile;
