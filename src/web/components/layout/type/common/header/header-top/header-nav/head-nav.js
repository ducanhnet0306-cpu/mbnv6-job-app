import {
  MenuWrapper,
  TopbarIcon,
  UserMenuItem,
  UserMenuWrapper,
  DropdownWrapper,
  LineVertical,
  TabWrapper,
  TabItem,
  ButtonSale,
  Badge,
  WrapperButtonRight
} from './style';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';

import { useEffect, useRef, useState } from 'react';
import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { commonServices, locationServices } from '@/services';
import ChatNotification from '@/components/common/notification/chat';
import { NotifyDropDown } from '@/components/common/notify-dropdown';
import { Button, ButtonVariant } from '@/components/common/form';
import GroupMenu from '@/components/common/group-menu';
import { UnderlineButton } from '../../../style';
import LoginPopup from '@/components/common/login-popup';
import { useAsPath } from '@/hooks/use-as-path';
import { usePathname, useRouter } from 'next/navigation';

const isChatSandbox = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';
const maxBadge = 99;

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const TopbarUser = ({
  authorized,
  self,
  menuConfig,
  config,
  jobConfig,
  citiesConfig,
  authType,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  const router = useRouter();
  const asPath = useAsPath();

  const [showMenu, setShowMenu] = useState(false);
  const [tab, setTab] = useState('tab1');

  const ref = useRef(null);

  useEffect(() => {
    setShowMenu(false);
  }, [asPath]);

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  const onSwitchTab = tab => {
    setTab(tab);
  };

  if (authorized) {
    const avatar = self.image_url || Resources.images.defaultAvatar;
    return (
      <DropdownWrapper ref={ref}>
        <UserMenuItem onClick={() => setShowMenu(!showMenu)}>
          <span className="avatar">
            <img src={avatar} alt="avatar" />
          </span>
          <img src="/icons/chevron-down.svg" width={20} height={20} alt="" />
        </UserMenuItem>

        <UserMenuWrapper show={showMenu}>
          <TabWrapper>
            <TabItem
              tabIndex="0"
              onClick={() => onSwitchTab('tab1')}
              className={tab === 'tab1' && 'active'}
            >
              Ứng viên
            </TabItem>
            <TabItem
              tabIndex="0"
              onClick={() => onSwitchTab('tab2')}
              className={tab === 'tab2' && 'active'}
            >
              Nhà tuyển dụng
            </TabItem>
          </TabWrapper>

          {tab === 'tab1' ? (
            <div className="scroll">
              <JobseekerCard
                self={self}
                authorized={authorized}
                jobConfig={jobConfig}
                citiesConfig={citiesConfig}
                isMenu={true}
              />

              <PersonalMenu
                self={self}
                authorized={authorized}
                menuConfig={menuConfig}
                config={config}
                authType={authType}
                setOpenLogin={setOpenLogin}
                setStep={setStep}
                setReturnUrl={setReturnUrl}
              />
            </div>
          ) : (
            <div className="scroll">
              <GroupMenu
                data={menuConfig.utilities_employer}
                title="Tiện ích tuyển dụng"
                authorized={authorized}
                authType={authType}
                isOpenNewTab={true}
                config={config}
              />

              <GroupMenu
                data={menuConfig.wallet_utilities}
                title="Tiện ích ví"
                authorized={authorized}
                authType={authType}
                isOpenNewTab={true}
                config={config}
              />
            </div>
          )}
        </UserMenuWrapper>
      </DropdownWrapper>
    );
  }

  const onLogin = () => {
    setOpenLogin(true);
    setStep('login');
    setReturnUrl(window.location.href);
  };

  return (
    <UnderlineButton content="Đăng nhập" onClick={onLogin} color={'#000000'} />
  );
};

const HeadNav = ({ menuConfig, config }) => {
  const {
    state: {
      user: { authorized, self, authType, unreadInbox }
    }
  } = useAppContext();
  const router = useRouter();
  const asPath = useAsPath();
  const pathname = usePathname();

  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});

  const refTooltip = useRef();
  const [openTooltip, setOpenTooltip] = useState(true);
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [returnUrl, setReturnUrl] = useState('');

  //** Effects */
  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }

    if (Object.keys(citiesConfig).length == 0) {
      getCitiesConfig();
    }
  }, []);

  useEffect(() => {
    const clearOffTooltip = setTimeout(() => {
      offTooltip();
    }, 30000);
    return () => clearTimeout(clearOffTooltip);
  }, []);

  //** Functions */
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

  const chatHandler = () => {
    const chatUrl = Resources.pages.chat({ user_id: 0, classified_id: 0 });
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(chatUrl);
    } else {
      window.open(chatUrl);
    }
  };

  const onSwitch = () => {
    if (authorized) {
      window.open(Resources.pages.manageListing);
    } else {
      router.push(Resources.pages.promo);
    }
  };

  useOnClickOutside(refTooltip, () => {
    offTooltip();
  });

  const offTooltip = () => {
    if (openTooltip) {
      setOpenTooltip(false);
    }
  };

  const onDeposit = () => {
    const returnUrl = `${Resources.url.rootUrl}${pathname}`;
    if (authorized) {
      router.push(Resources.mbnPages.deposit({ returnUrl: returnUrl }));
    } else {
      router.push(Resources.mbnPages.login(asPath));
    }
  };

  const redirectToManageListing = () => {
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(
        `${Resources.pages.createJobseeker}?code=jobseeker&is_reader=true`
      );
    } else {
      router.push(
        `${Resources.pages.createJobseeker}?code=jobseeker&is_reader=true`
      );
    }
  };

  return (
    <MenuWrapper>
      {config.desktop.header.hiddenRightIcon ? null : (
        <>
          {isChatSandbox && (
            <DropdownWrapper>
              <RightTopbarIcon
                icon={
                  <img
                    src="/icons/message.svg"
                    width="20px"
                    height="20px"
                    alt="chat"
                  />
                }
                onClick={chatHandler}
              />
              <ChatNotification />
            </DropdownWrapper>
          )}
          <RightTopbarIcon
            icon={
              <img
                src="/icons/heart.svg"
                width="20px"
                height="20px"
                alt="favorite"
              />
            }
          />
          <NotifyDropDown badgeCount={unreadInbox} maxBadge={maxBadge} />
          <WrapperButtonRight>
            <Button
              className="btn-posting"
              variant={ButtonVariant.solidGreen}
              onClick={redirectToManageListing}
              size="small"
            >
              <span>Tạo hồ sơ miễn phí</span>
            </Button>
          </WrapperButtonRight>
          <LineVertical color="#A3A3A3" />
        </>
      )}
      <TopbarUser
        authorized={authorized}
        self={self}
        menuConfig={menuConfig}
        jobConfig={jobConfig}
        citiesConfig={citiesConfig}
        config={config}
        authType={authType}
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />

      {self?.has_deposit_reward && (
        <ButtonSale onClick={onDeposit}>
          {/* <img src="/images/newyear/gold.png" alt="" /> */}
          <span>Nạp tiền</span>
          <Badge>+15%</Badge>
        </ButtonSale>
      )}

      {config.desktop.header.showToFindJob ? (
        <UnderlineButton
          onClick={() => router.push('/')}
          content="Xem & Tìm kiếm tin đăng"
        />
      ) : (
        <UnderlineButton
          onClick={onSwitch}
          content="Dành cho nhà tuyển dụng"
          isCampaign={self?.has_deposit_reward}
        />
      )}

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}
    </MenuWrapper>
  );
};

export default HeadNav;
