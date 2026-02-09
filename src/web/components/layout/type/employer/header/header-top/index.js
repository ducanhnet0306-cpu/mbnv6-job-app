import { BackIcon, HeaderTopWrapper } from './style';
import HeadNavBlock from './header-nav';

import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import HamburgerMenu from '../../../common/header/header-top/hamburger-menu';
import { useEffect, useState } from 'react';
import { Drawer } from '@/components/common';
import PersonalMobile from '../../../common/personal-mobile';
import { EmployerLogo } from '@/components/common/logo';
import { usePathname, useRouter } from 'next/navigation';

const HeaderTop = ({ config, menuConfig, jobConfig, citiesConfig }) => {
  const {
    state: {
      user: { authorized, self, authType }
    }
  } = useAppContext();
  const router = useRouter();
  const pathname = usePathname();

  const [showMenu, setShowMenu] = useState(false);

  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setIsVisible(true);
        return;
      }

      // Show header when scrolling up and scroll to top, hide when scrolling down
      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      // Update last scroll position
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlHeader);

    return () => {
      window.removeEventListener('scroll', controlHeader);
    };
  }, [lastScrollY]);

  useEffect(() => {
    setShowMenu(false);
  }, [pathname]);

  const onBack = () => {
    if (history.length === 1) {
      router.push(Resources.pages.employer);
    } else {
      router.back();
    }
  };

  return (
    <>
      <HeaderTopWrapper config={config} isVisible={isVisible}>
        <BackIcon
          src="/icons/chevron-left.svg"
          alt="back"
          showBack={config.mobile.header.showBack}
          onClick={onBack}
        />

        <EmployerLogo config={config} />

        <span />

        {(config.desktop.isListing || config.mobile.isListing) && (
          <HamburgerMenu
            config={config}
            menuConfig={menuConfig}
            setShowMenu={setShowMenu}
          />
        )}

        <HeadNavBlock menuConfig={menuConfig} config={config} />
      </HeaderTopWrapper>

      <Drawer open={showMenu} onClose={() => setShowMenu(false)}>
        <PersonalMobile
          authorized={authorized}
          citiesConfig={citiesConfig}
          config={config}
          jobConfig={jobConfig}
          menuConfig={menuConfig}
          self={self}
          showPersonal={showMenu}
          authType={authType}
        />
      </Drawer>
    </>
  );
};

export default HeaderTop;
