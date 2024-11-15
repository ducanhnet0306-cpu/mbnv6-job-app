import { Drawer } from '@/components/common';
import { useEffect, useState } from 'react';
import { HamburgerMenuWrapper, NotiNum } from './style';
import { useAppContext } from '@/context';
import { commonServices, locationServices } from '@/services';
import { useRouter } from 'next/router';
import PersonalMobile from '../../../personal-mobile';
import Image from 'next/image';

const maxBadge = 99;

const HamburgerMenu = ({ config, menuConfig }) => {
  const router = useRouter();

  const {
    state: {
      user: { authorized, self, authType, unreadInbox },
      chat: { notification }
    }
  } = useAppContext();

  const [showMenu, setShowMenu] = useState(false);
  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});
  const [badgeCount, setBadgeCount] = useState(+unreadInbox + +notification);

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
  }, [router.pathname]);

  useEffect(() => {
    setBadgeCount(+unreadInbox + +notification);
  }, [badgeCount, unreadInbox, notification]);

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

  if (!config.mobile.header.showHamburgerMenu) {
    return null;
  }

  return (
    <>
      <HamburgerMenuWrapper config={config} onClick={() => setShowMenu(true)}>
        {badgeCount > 0 && (
          <NotiNum>{badgeCount > maxBadge ? maxBadge : badgeCount}</NotiNum>
        )}
        <Image width={16} height={16} alt="Menu" src="/icons/hamburger.svg" />
      </HamburgerMenuWrapper>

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

export default HamburgerMenu;
