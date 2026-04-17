'use client';
import { MenuMobileWrapper } from './style';
import { Constant } from '@/resources';
import MenuMobileCommon from './common';
import { MenuBottomJobseekerData, MenuBottomEmployerData } from './data';
import LoginPopup from '@/components/common/login-popup';
import { useState } from 'react';

const MenuBottom = ({ menuConfig, config }) => {
  const [openLogin, setOpenLogin] = useState(false);
  const [returnUrl, setReturnUrl] = useState('');

  if (!config.mobile.header.mobile) return <></>;

  return (
    <>
      <MenuMobileWrapper config={config}>
        {config.mobile.header.layout === Constant.layout.style.common ? (
          <MenuMobileCommon
            data={MenuBottomJobseekerData}
            setOpenLogin={setOpenLogin}
            setReturnUrl={setReturnUrl}
          />
        ) : (
          <MenuMobileCommon
            data={MenuBottomEmployerData}
            setOpenLogin={setOpenLogin}
            setReturnUrl={setReturnUrl}
          />
        )}
      </MenuMobileWrapper>

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
        />
      )}
    </>
  );
};

MenuBottom.defaultProps = {
  menuConfig: { menu_bottom: [] }
};

export default MenuBottom;
