import { toastUnimplementFeature } from '@/utils/common';
import {
  MenuWrapper,
  TopbarIcon,
  ButtonWrapper,
  LoginButton,
  UserMenuItem,
  AddPostingButton,
  UserMenuWrapper,
  DropdownWrapper,
  NotifyWrapper,
  NotificationHome
} from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { commonServices, locationServices } from '@/services';
import ChatNotification from '@/components/common/notification/chat';
const isChatSandbox = process.env.NEXT_PUBLIC_CHAT_SANDBOX === 'true';

const RightTopbarIcon = ({ icon, onClick, config }) => (
  <TopbarIcon onClick={onClick} config={config}>
    {icon}
  </TopbarIcon>
);

const TopbarUser = ({
  authorized,
  self,
  menuConfig,
  config,
  jobConfig,
  citiesConfig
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
          <img src="/icons/chevron-down.svg" width="20px" height="20px" />
        </UserMenuItem>

        {showMenu && (
          <UserMenuWrapper ref={ref}>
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
              />
            </div>
          </UserMenuWrapper>
        )}
      </DropdownWrapper>
    );
  }

  const onLogin = () => {
    router.push(Resources.mbnPages.login(router.asPath));
  };

  return <LoginButton onClick={onLogin}>Đăng nhập</LoginButton>;
};

const TopbarNotification = () => {
  const [showMenu, setShowMenu] = useState(false);
  const ref = useRef();

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  return (
    <DropdownWrapper>
      <RightTopbarIcon
        onClick={() => setShowMenu(!showMenu)}
        icon={<img src="/icons/bell.svg" width="20px" height="20px" />}
      />

      {showMenu && (
        <NotifyWrapper ref={ref}>
          <div className="scroll">
            <NotificationHome setShowMenu={setShowMenu} />
          </div>
        </NotifyWrapper>
      )}
    </DropdownWrapper>
  );
};

const HeadNav = ({ menuConfig, config }) => {
  const {
    state: {
      user: { authorized, self },
      common
    }
  } = useAppContext();
  const { isMobile } = common;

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
    window.open(`/chatroom/join/0-0`);
  };
  return (
    <MenuWrapper showChatMobile={config?.mobile?.header?.showChat}>
      {isChatSandbox && config?.mobile?.header?.showChat && (
        <>
          <RightTopbarIcon
            config={config}
            icon={
              <img
                src="/icons/message.svg"
                width="20px"
                height="20px"
                onClick={chatHandler}
              />
            }
          />
          <ChatNotification config={config} />
        </>
      )}

      {!isMobile && (
        <>
          <RightTopbarIcon
            icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
          />

          <TopbarNotification authorized={authorized} self={self} />

          <ButtonWrapper>
            <TopbarUser
              authorized={authorized}
              self={self}
              menuConfig={menuConfig}
              jobConfig={jobConfig}
              citiesConfig={citiesConfig}
              config={config}
            />

            <AddPostingButton onClick={toastUnimplementFeature}>
              Đăng tin / Tìm ứng viên
              <img src="/icons/login-icon.svg" width="20px" height="20px" />
            </AddPostingButton>
          </ButtonWrapper>
        </>
      )}
    </MenuWrapper>
  );
};

export default HeadNav;
