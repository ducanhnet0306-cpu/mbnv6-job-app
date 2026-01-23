import {
  AccountName,
  ButtonClassified,
  LineDot,
  NameWrapper,
  SidebarFlex,
  SidebarWrapper,
  WelcomeContent
} from './style';
import Utilities from './utilities';
import MBPayWallet from './mbpay';
import Personal from './personal';
import { Resources } from '@/resources';
import { MBN_VLN_MAPPINGS } from '@/utils/common';
import { classifiedServices } from '@/services';
import { toast } from 'react-toastify';
import { useState } from 'react';
import LoginPopup from '@/components/common/login-popup';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { useRouter } from 'next/navigation';

const Sidebar = ({ account, data, authorized, menuConfig }) => {
  const router = useRouter();
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');

  const onClickMenuItem = item => {
    const isMBNPage = Object.keys(MBN_VLN_MAPPINGS).includes(item.code);
    const mbnUrl = MBN_VLN_MAPPINGS[item.code];

    if (item.is_anonymous === false && !authorized) {
      setOpenLogin(true);
      setStep('login');
    } else {
      if (isMBNPage) {
        if (typeof mbnUrl === 'function') {
          const url = mbnUrl();
          redirectToMBN(url, authorized, true);
        } else {
          redirectToMBN(mbnUrl, authorized, true);
        }

        return;
      } else {
        if (item.code == 'change_password') {
          setOpenLogin(true);
          setStep('change_password');
          return;
        }
      }

      router.push(item.url);
    }
  };

  const onAddPosting = async () => {
    const resp = await classifiedServices.postingCheckBlock({ site_id: 3 });

    if (resp.success) {
      router.push(Resources.pages.postingFlow);
    } else {
      toast.error(resp.error?.message || Resources.generalError);
    }
  };

  const getMenuData = menus => {
    if (!authorized) {
      return menus?.filter(item => !item.is_auth);
    }

    return menus;
  };

  const avatar = data?.image_url || Resources.images.defaultAvatar;

  return (
    <SidebarWrapper>
      <SidebarFlex>
        {authorized ? (
          <AccountName>
            <img src={avatar} width={40} height={40} alt="" />
            <NameWrapper>
              <span className="name-title">Xin chào,</span>
              <span className="full-name">
                {data?.full_name ? data?.full_name : data?.phone}
              </span>
            </NameWrapper>
          </AccountName>
        ) : (
          <WelcomeContent>
            <span>Xin chào, Nhà tuyển dụng</span>
          </WelcomeContent>
        )}

        <LineDot />

        {/* <ButtonClassified onClick={onAddPosting}>
          <img
            src="/icons/classified-icon-white.svg"
            width={24}
            height={24}
            alt=""
          />
          <span className="title">Đăng tin</span>
        </ButtonClassified>

        <LineDot /> */}

        <Utilities
          data={getMenuData(menuConfig?.utilities_employer)}
          onClickMenuItem={onClickMenuItem}
          authorized={authorized}
        />

        <MBPayWallet
          data={getMenuData(menuConfig?.mbpay_wallet)}
          account={account}
          authorized={authorized}
          onClickMenuItem={onClickMenuItem}
        />

        <Personal
          data={getMenuData(menuConfig?.personal_employer)}
          onClickMenuItem={onClickMenuItem}
          authorized={authorized}
        />
      </SidebarFlex>

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={window.location.href}
          currentStep={step}
        />
      )}
    </SidebarWrapper>
  );
};

export default Sidebar;
