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
  config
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

      <JobseekerCard self={self} authorized={authorized} />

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
