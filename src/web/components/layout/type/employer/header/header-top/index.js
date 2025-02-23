import { BackIcon, HeaderTopWrapper, LogoWrapperEmployer } from './style';
import HeadNavBlock from './header-nav';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import HamburgerMenu from '../../../common/header/header-top/hamburger-menu';
import { useEffect, useState } from 'react';
import { Logo } from '../../../common/header/header-top/style';
import { Drawer } from '@/components/common';
import PersonalMobile from '../../../common/personal-mobile';

const HeaderTop = ({ config, menuConfig, jobConfig, citiesConfig }) => {
  const {
    state: {
      common: { isMobile },
      user: { authorized, self, authType }
    }
  } = useAppContext();
  const router = useRouter();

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
  }, [router.pathname]);

  const onBack = () => {
    if (history.length === 1) {
      router.push(Resources.pages.employer);
    } else {
      router.back();
    }
  };

  const EmployerLogo = ({ config }) => {
    if (config.desktop.isListing) {
      return <Logo config={config} />;
    }

    const onClick = () => {
      if (!isMobile) {
        if (location.pathname !== Resources.pages.manageListing) {
          router.push(Resources.pages.manageListing);
        } else {
          window.location.reload();
        }
      }
    };

    return (
      <LogoWrapperEmployer config={config} onClick={onClick}>
        <img src="/logo/employer.svg" alt="logo-employer" />
        <span className="title">Dành cho nhà tuyển dụng</span>
      </LogoWrapperEmployer>
    );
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

        {config.desktop.isListing && (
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
