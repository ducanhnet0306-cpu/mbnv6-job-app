import { useAppContext } from '@/context';
import Meta from '../common/seo/meta';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Bagde,
  EmployerHeader,
  EmployerWrapper,
  MBPayBalance,
  MBPayContent,
  MBPayMenu,
  MBPayWrapper,
  PersonalMenu,
  PersonalWrapper,
  UltilityItem,
  UtilityWrapper,
  UnauthorizeContent,
  UnauthorizeMBPayContent,
  UserInfo,
  EmployerRankInfo,
  DepositBadge
} from './style';
import { EmployerLogo } from '../common/logo';
import { Button } from '../common/form';
import {
  isAccountHasDeposit,
  MBN_VLN_MAPPINGS,
  numberWithDots
} from '@/utils/common';
import { Constant, Resources } from '@/resources';
import { classifiedServices, jobServices, userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import { PageLoader, SplitLine } from '../common';
import { storage } from '@/browser/storage';
import { toast } from 'react-toastify';
import LoginPopup from '../common/login-popup';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';

const UtilityConfig = {
  candidates: { bgImg: '/images/menus/candidates.png' },
  manage_candidates: { bgImg: '/images/menus/manage_candidates.png' },
  manage_listing: { bgImg: '/images/menus/manage_listing.png' }
};

const EmployerHome = ({ menuConfig }) => {
  const router = useRouter();

  // Login key.
  const { key } = router.query;

  const {
    state: {
      user: { account, authorized, self, unread, loginInfo },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');

  const isDeposit = isAccountHasDeposit(loginInfo);

  useEffect(() => {
    // Nếu có key (login key) cần chờ valid token xong mới check redirect.
    if (!key) {
      checkRedirect();
    }
  }, [key]);

  useEffect(() => {
    // Valid token xong sẽ check redirect.
    if (authorized && loading) {
      checkRedirect();
    }
  }, [authorized]);

  useEffect(() => {
    // Page Employer home chỉ hiển thị mobile, desktop sẽ về home.
    if (!isMobile) {
      router.push('/');
    }
  }, [isMobile]);

  useEffect(() => {
    if (authorized) {
      getUnreads();
    }
  }, [authorized]);

  const checkRedirect = () => {
    // Employer home sẽ là trang đệm cho trường hợp từ Home page (vieclam.net)
    // qua các trang /candidates, /dashboard/candidates, /manage-listing, ... (Employer layout)
    // để khi user back sẽ về home employer. CHỈ HOẠT ĐỘNG TRÊN MOBILE.
    const { redirectUrl } = router.query;
    if (redirectUrl) {
      redirect(redirectUrl);
    } else {
      setLoading(false);
    }
  };

  const redirect = async url => {
    await router.replace(router.pathname, null, { shallow: true });
    router.push(url);
  };

  const getUnreads = async () => {
    const resp = await jobServices.getUnread();
    if (resp.success) {
      dispatch({
        type: userAction.SET_UNREAD,
        payload: { data: resp.data.total }
      });
    }
  };

  const onLogin = () => {
    setOpenLogin(true);
    setStep('login');
    setReturnUrl(window.location.href);
  };

  const onAddPosting = async () => {
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(Resources.pages.postingFlow);
      return;
    }
    const resp = await classifiedServices.postingCheckBlock({ site_id: 3 });
    if (resp.success) {
      router.push(Resources.pages.postingFlow);
    } else {
      toast.error(resp.error?.message || Resources.generalError);
    }
  };

  const onClickMenuItem = item => {
    const isMBNPage = Object.keys(MBN_VLN_MAPPINGS).includes(item.code);
    const mbnUrl = MBN_VLN_MAPPINGS[item.code];

    if (item.is_anonymous === false && !authorized) {
      setOpenLogin(true);
      setStep('login');
      if (isMBNPage) {
        if (typeof mbnUrl === 'function') {
          const url = mbnUrl();
          setReturnUrl(url);
        } else {
          setReturnUrl(mbnUrl);
        }
      } else {
        setReturnUrl(item.url);
      }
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

  const renderHeader = () => (
    <EmployerHeader>
      <EmployerLogo />
      <Button
        variant={'outlineGray'}
        style={{ color: '#01163A', borderColor: '#01163A', width: '120px' }}
        onClick={onAddPosting}
      >
        Đăng tin
      </Button>
    </EmployerHeader>
  );

  const renderUserInfo = () =>
    authorized ? (
      <UserInfo>
        <img
          alt="avatar"
          className="avatar"
          src={self.image_url || Resources.images.defaultAvatar}
        />

        <div>
          <div>
            <span>Xin chào,</span>
          </div>
          <div>
            <span className="full-name">{self.full_name || self.phone}</span>
          </div>
        </div>
      </UserInfo>
    ) : (
      <UnauthorizeContent>
        <span>Xin chào, Nhà tuyển dụng</span>
        <div className="sign-in" onClick={onLogin}>
          Đăng nhập ngay
        </div>
      </UnauthorizeContent>
    );

  const renderMBPayMenus = () => (
    <MBPayMenu>
      {menuConfig.mbpay_wallet?.map(menu => (
        <div
          key={menu.id}
          className={'menu-item' + (authorized ? ' auth' : '')}
          onClick={() => onClickMenuItem(menu)}
        >
          <img alt="" src={menu.icon_url} />
          <span>{menu.name}</span>
          {menu.code === 'deposit' && (
            <>
              {self?.has_deposit_reward ? (
                <div className="sale">Tặng đến 30%</div>
              ) : (
                isDeposit && <DepositBadge>Tặng 50%</DepositBadge>
              )}
            </>
          )}
        </div>
      ))}
    </MBPayMenu>
  );

  const renderMBPay = () => (
    <MBPayWrapper>
      <EmployerRankInfo />
      {authorized ? (
        <MBPayContent>
          <MBPayBalance>
            <div className="balance-item">
              <span className="title">Tài khoản chính</span>
              <h2 className="balance">
                {numberWithDots(account?.account_amount)} đ
              </h2>
            </div>

            <div className="balance-item bonus">
              <span className="title">Khuyến mãi</span>
              <h2 className="balance">
                {numberWithDots(account?.account_bonus)} đ
              </h2>
            </div>
          </MBPayBalance>
          {renderMBPayMenus()}
        </MBPayContent>
      ) : (
        <UnauthorizeMBPayContent>{renderMBPayMenus()}</UnauthorizeMBPayContent>
      )}
    </MBPayWrapper>
  );

  const onLogout = async () => {
    await userServices.logout();
    storage.removeCache(Constant.storageKey.token);
    storage.removeCache(Constant.storageKey.posting);
    storage.removeCache(Constant.storageKey.manage_business);

    window.location.href = router.asPath;
  };

  const renderLogout = menu =>
    authorized && (
      <PersonalMenu key={menu.id} onClick={onLogout}>
        <span className="name">{menu.name}</span>
      </PersonalMenu>
    );

  const RenderContent = ({ title = '', icon_title = '', data = [] }) => {
    return (
      <PersonalWrapper>
        <h3 className="title">
          <img src={icon_title} alt="" />
          <span>{title}</span>
        </h3>

        <div>
          {data.map(menu =>
            menu.action === Constant.menu.action.signOut ? (
              renderLogout(menu)
            ) : (
              <PersonalMenu key={menu.id} onClick={() => onClickMenuItem(menu)}>
                <span className="name">{menu.name}</span>
              </PersonalMenu>
            )
          )}
        </div>
      </PersonalWrapper>
    );
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <EmployerWrapper>
      <Meta title="Nhà tuyển dụng" />

      {renderHeader()}
      {renderUserInfo()}
      {renderMBPay()}

      <SplitLine bgrcolor="#fff" heightMobile={authorized ? 12 : 24} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <RenderContent
          title={'Tiện ích'}
          icon_title={'/icons/menus/utilities.svg'}
          data={menuConfig.utilities_employer}
        />

        <RenderContent
          title={'Cá nhân'}
          icon_title={'/icons/menus/personal.svg'}
          data={menuConfig.personal_employer}
        />
      </div>

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}
    </EmployerWrapper>
  );
};

export default EmployerHome;
