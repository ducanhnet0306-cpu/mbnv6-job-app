import {
  MenuWrapper,
  TopbarIcon,
  ButtonWrapper,
  UserMenuItem,
  UserMenuWrapper,
  DropdownWrapper
} from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { commonServices, inboxServices, locationServices } from '@/services';
import ChatNotification from '@/components/common/notification/chat';
import { NotifyDropDown } from '@/components/common/notify-dropdown';
import { Button, ButtonVariant } from '@/components/common/form';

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
  authType
}) => {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);

  const ref = useRef(null);

  useEffect(() => {
    setShowMenu(false);
  }, [router.asPath]);

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  if (authorized) {
    const avatar = self.image_url || Resources.images.defaultAvatar;
    return (
      <DropdownWrapper>
        <UserMenuItem onClick={() => setShowMenu(!showMenu)}>
          <span className="avatar">
            <img src={avatar} alt="avatar" />
          </span>
          <img
            src="/icons/chevron-down.svg"
            width="20px"
            height="20px"
            alt=""
          />
        </UserMenuItem>

        <UserMenuWrapper ref={ref} show={showMenu}>
          <div className="scroll">
            <JobseekerCard
              self={self}
              authorized={authorized}
              jobConfig={jobConfig}
              citiesConfig={citiesConfig}
            />

            <PersonalMenu
              self={self}
              authorized={authorized}
              menuConfig={menuConfig}
              config={config}
              authType={authType}
            />
          </div>
        </UserMenuWrapper>
      </DropdownWrapper>
    );
  }

  const onLogin = () => {
    router.push(Resources.mbnPages.login(router.asPath));
  };

  return (
    <Button variant={ButtonVariant.outlineGray} onClick={onLogin}>
      Đăng nhập
    </Button>
  );
};

const HeadNav = ({ menuConfig, config }) => {
  const {
    state: {
      user: { authorized, self, authType }
    }
  } = useAppContext();
  const router = useRouter();

  const [jobConfig, setJobConfig] = useState({});
  const [citiesConfig, setCitiesConfig] = useState({});
  const [totalNotifyAuthorized, setTotalNotifyAuthorized] = useState(0);
  const [totalNotifyUnAuthorized, setTotalNotifyUnAuthorized] = useState(0);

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
    if (authorized) {
      getUnreadInboxesAuthorized();
    } else {
      getUnreadInboxesUnAuthorized();
    }
  }, [authorized]);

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

  const getUnreadInboxesAuthorized = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();
    if (resp.success) {
      setTotalNotifyAuthorized(resp.data.total_unreads);
    }
  };

  const getUnreadInboxesUnAuthorized = async () => {
    const resp = await inboxServices.getLatestPublicInboxes();
    if (resp.success) {
      setTotalNotifyUnAuthorized(resp.data.total);
    }
  };

  const chatHandler = () => {
    window.open(Resources.pages.chat({ user_id: 0, classified_id: 0 }));
  };

  const onSwitch = () => {
    if (authorized) {
      router.push(Resources.pages.candidates);
    } else {
      router.push(Resources.pages.promo);
    }
  };

  return (
    <MenuWrapper>
      {isChatSandbox && (
        <>
          <div>
            <RightTopbarIcon
              icon={
                <img
                  src="/icons/message.svg"
                  width="20px"
                  height="20px"
                  onClick={chatHandler}
                  alt="chat"
                />
              }
            />
            <ChatNotification />
          </div>
        </>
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

      <NotifyDropDown
        badgeCount={
          authorized ? totalNotifyAuthorized : totalNotifyUnAuthorized
        }
        maxBadge={maxBadge}
      />

      <ButtonWrapper>
        <TopbarUser
          authorized={authorized}
          self={self}
          menuConfig={menuConfig}
          jobConfig={jobConfig}
          citiesConfig={citiesConfig}
          config={config}
          authType={authType}
        />

        <Button
          variant={ButtonVariant.solidGreen}
          onClick={onSwitch}
          style={{ flex: 'none', width: 'fit-content' }}
        >
          <span>Đăng tin / Tìm ứng viên</span>
          <img
            src="/icons/menus/switch.svg"
            width="20px"
            height="20px"
            alt="switch"
          />
        </Button>
      </ButtonWrapper>
    </MenuWrapper>
  );
};

export default HeadNav;
