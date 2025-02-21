import { BackIcon, HeaderTopWrapper } from './style';
import HeadNavBlock from './header-nav';
import { useRouter } from 'next/router';
import { EmployerLogo } from '@/components/common/logo';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import HamburgerMenu from '../../../common/header/header-top/hamburger-menu';
import { useState } from 'react';

const HeaderTop = ({ config, menuConfig }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();

  const [showMenu, setShowMenu] = useState(false);

  const onBack = () => {
    if (history.length === 1) {
      router.push(Resources.pages.employer);
    } else {
      router.back();
    }
  };

  const onRedirectEmployer = () => {
    if (!isMobile) {
      if (location.pathname !== Resources.pages.manageListing) {
        router.push(Resources.pages.manageListing);
      } else {
        window.location.reload();
      }
    }
  };

  return (
    <HeaderTopWrapper config={config}>
      <BackIcon
        src="/icons/chevron-left.svg"
        alt="back"
        showBack={config.mobile.header.showBack}
        onClick={onBack}
      />

      <EmployerLogo config={config} onClick={onRedirectEmployer} />

      <span />

      <HamburgerMenu
        config={config}
        menuConfig={menuConfig}
        setShowMenu={() => {}}
      />
      <HeadNavBlock menuConfig={menuConfig} config={config} />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
