import {
  BackIcon,
  HeaderTopWrapper,
  HeadNavWrapper,
  LeftContent,
  Logo,
  MenuWrapper,
  RightContent
} from './style';
import HeadNavBlock from './header-nav';
import HeaderSearch from './header-search';
import HeaderTool from './header-tool';

import HamburgerMenu from './hamburger-menu';
import OtherBtn from './other-btn';
import { useEffect, useState } from 'react';
import { useAppContext } from '@/context';
import { commonServices, locationServices } from '@/services';
import PersonalMobile from '../../personal-mobile';
import { Drawer } from '@/components/common';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/common/form';
import { Resources } from '@/resources';
import LoginPopup from '@/components/common/login-popup';

const HeaderTop = ({ config, filterValues, menuConfig }) => {
  const router = useRouter();
  const pathname = usePathname();

  const {
    state: {
      user: { authorized, self, authType }
    }
  } = useAppContext();

  const [showMenu, setShowMenu] = useState(false);
  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');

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
    if (showMenu && Object.keys(jobConfig).length === 0) {
      getJobConfig();
    }
    if (showMenu && Object.keys(citiesConfig).length === 0) {
      getCitiesConfig();
    }
  }, [showMenu]);

  useEffect(() => {
    setShowMenu(false);
  }, [pathname]);

  const onBack = () => {
    if (history.length === 1) {
      router.push('/');
    } else {
      router.back();
    }
  };

  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getCitiesConfig = async () => {
    const resp = await locationServices.getCities();
    if (resp.success) {
      setCitiesConfig(resp.data);
    }
  };

  const onRedirectManage = () => {
    if (authorized) {
      router.push(Resources.pages.employer);
    } else {
      router.push(Resources.pages.promo);
    }
  };

  return (
    <>
      <HeaderTopWrapper config={config} $isVisible={isVisible}>
        <LeftContent
          $hiddenRightIcon={config.desktop.header.hiddenRightIcon}
          $showTool={config.desktop.header.showTool}
        >
          <BackIcon
            src="/icons/chevron-left.svg"
            alt="back"
            $showBack={config.mobile.header.showBack}
            onClick={onBack}
          />

          <Logo config={config} />

          <HeaderTool
            config={config}
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />

          <HeaderSearch config={config} filterValues={filterValues} />
          <MenuWrapper config={config}>
            <OtherBtn config={config} />
            {config.mobile.header?.isShowManage && (
              <Button
                variant={'outline'}
                onClick={onRedirectManage}
                style={{ width: '130px', height: '32px', fontSize: '14px' }}
              >
                Đến tuyển dụng
              </Button>
            )}
            <HamburgerMenu
              config={config}
              menuConfig={menuConfig}
              setShowMenu={setShowMenu}
            />
          </MenuWrapper>
        </LeftContent>

        <RightContent>
          <HeadNavWrapper>
            <HeadNavBlock
              menuConfig={menuConfig}
              config={config}
              setOpenLogin={setOpenLogin}
              setStep={setStep}
              setReturnUrl={setReturnUrl}
            />
          </HeadNavWrapper>
        </RightContent>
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

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}
    </>
  );
};

export default HeaderTop;
