import {
  AccountName,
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
import { MBN_VLN_MAPPINGS, toastUnimplementFeature } from '@/utils/common';
import { useState } from 'react';
import LoginPopup from '@/components/common/login-popup';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/common/form';
import { classifiedServices } from '@/services';
import { toast } from 'react-toastify';

const Sidebar = ({ account, data, authorized, menuConfig }) => {
  const router = useRouter();
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');

  const onClickMenuItem = item => {
    const isMBNPage = MBN_VLN_MAPPINGS[item.code];
    const mbnUrl = isMBNPage
      ? typeof MBN_VLN_MAPPINGS[item.code] === 'function'
        ? MBN_VLN_MAPPINGS[item.code]()
        : MBN_VLN_MAPPINGS[item.code]
      : null;

    const chatUrl = Resources.pages.chat({ user_id: 0, classified_id: 0 });

    // Feature chưa implement
    if (item.code === 'coupon') {
      toastUnimplementFeature();
      return;
    }

    // Chưa login
    if (!item.is_anonymous && !authorized) {
      setOpenLogin(true);
      setStep('login');

      const returnUrl = isMBNPage
        ? mbnUrl
        : item.code === 'chat'
        ? chatUrl
        : item.url;

      setReturnUrl(returnUrl);
      return;
    }

    // MBN page
    if (isMBNPage) {
      redirectToMBN(mbnUrl, authorized, true);
      return;
    }

    // Change password
    if (item.code === 'change_password') {
      setOpenLogin(true);
      setStep('change_password');
      return;
    }

    // Chat
    if (item.code === 'chat') {
      window.open(chatUrl);
      return;
    }

    // Default
    router.push(item.url);
  };

  const getMenuData = menus => {
    if (!authorized) {
      return menus?.filter(item => !item.is_auth);
    }

    return menus;
  };

  const redirectToPosting = async () => {
    const resp = await classifiedServices.postingCheckBlock({ site_id: 3 });

    if (resp.success) {
      router.push(Resources.pages.postingFlow);
    } else {
      toast.error(resp.error?.message || Resources.generalError);
    }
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

        <Button
          variant="outline"
          onClick={redirectToPosting}
          style={{ margin: '0 12px', width: 'calc(100% - 24px)' }}
        >
          Đăng tuyển miễn phí
        </Button>

        <LineDot />

        <MBPayWallet account={account} authorized={authorized} />

        <Utilities
          data={getMenuData(menuConfig?.utilities_wallet)}
          onClickMenuItem={onClickMenuItem}
          authorized={authorized}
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
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}
    </SidebarWrapper>
  );
};

export default Sidebar;
