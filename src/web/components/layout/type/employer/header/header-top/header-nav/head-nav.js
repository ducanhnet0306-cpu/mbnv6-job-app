import { MenuWrapper, TopbarIcon } from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import ChatNotification from '@/components/common/notification/chat';
import { NotifyDropDown } from '@/components/common/notify-dropdown';
import { DropdownWrapper } from '@/components/common/notify-dropdown/style';
import { UnderlineButton } from '@/components/layout/type/common/style';
import {
  LineVertical,
  TabItem,
  TabWrapper,
  UserMenuItem,
  UserMenuWrapper
} from '@/components/layout/type/common/header/header-top/header-nav/style';
import { Button, ButtonVariant } from '@/components/common/form';
import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import GroupMenu from '@/components/common/group-menu';
import { useEffect, useRef, useState } from 'react';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import {
  classifiedServices,
  commonServices,
  locationServices
} from '@/services';
import { toast } from 'react-toastify';

const allowChat = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';
const maxBadge = 99;

const TopbarUser = ({
  authorized,
  self,
  menuConfig,
  config,
  jobConfig,
  citiesConfig,
  authType
}) => {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const [tab, setTab] = useState('tab1');

  const ref = useRef(null);

  useEffect(() => {
    setShowMenu(false);
  }, [router.asPath]);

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
                PersonalMenu
                self={self}
                authorized={authorized}
                menuConfig={menuConfig}
                config={config}
                authType={authType}
              />
            </div>
          ) : (
            <div className="scroll">
              <GroupMenu
                GroupMenu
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
    router.push(Resources.mbnPages.login(router.asPath));
  };

  return (
    <UnderlineButton content="Đăng nhập" onClick={onLogin} color={'#000000'} />
  );
};

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const HeadNav = ({ menuConfig, config }) => {
  const {
    state: {
      user: { authorized, self, authType, unreadInbox }
    }
  } = useAppContext();
  const router = useRouter();

  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});

  //** Effects */
  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }

    if (Object.keys(citiesConfig).length == 0) {
      getCitiesConfig();
    }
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
    window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
  };

  const onSwitch = () => {
    router.push('/');
  };

  const redirectToPosting = async () => {
    if (!authorized) {
      router.push(Resources.mbnPages.login(router.asPath));
      return;
    }
    const resp = await classifiedServices.postingCheckBlock();

    if (resp.success) {
      router.push(Resources.pages.postingFlow);
    } else {
      toast.error(
        resp.error?.message ||
          'Bạn đã vượt quá 10 tin nháp. Vui lòng mua dịch vụ cho các tin này và thử lại.'
      );
    }
  };
  const redirectToManageListing = () => {
    router.push(Resources.pages.manageListing);
  };
  return (
    <MenuWrapper>
      {allowChat && (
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

      {config.desktop.header.showToManageListing ? (
        <UnderlineButton
          onClick={redirectToManageListing}
          content="Về quản lý tin"
        />
      ) : (
        <Button
          className="btn-switch"
          variant={ButtonVariant.solidBlue}
          onClick={redirectToPosting}
        >
          <span>Đăng tin miễn phí!</span>
        </Button>
      )}

      {!config.desktop.header.showToManageListing && (
        <>
          <LineVertical color="#A3A3A3" />
          <TopbarUser
            authorized={authorized}
            self={self}
            menuConfig={menuConfig}
            jobConfig={jobConfig}
            citiesConfig={citiesConfig}
            config={config}
            authType={authType}
          />
        </>
      )}

      {config.desktop.header.showToFindJob === false ? null : (
        <UnderlineButton onClick={onSwitch} content="Xem & Tìm kiếm tin đăng" />
      )}
    </MenuWrapper>
  );
};

export default HeadNav;
