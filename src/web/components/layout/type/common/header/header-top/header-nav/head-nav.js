import {
  MenuWrapper,
  TopbarIcon,
  ButtonWrapper,
  UserMenuItem,
  UserMenuWrapper,
  DropdownWrapper,
  LineVertical
} from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { commonServices, locationServices } from '@/services';
import ChatNotification from '@/components/common/notification/chat';
import { NotifyDropDown } from '@/components/common/notify-dropdown';
import { ButtonUnderline } from '../../../style';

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
    <ButtonUnderline content="Đăng nhập" color="#000000" onClick={onLogin} />
  );
};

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
    if (authorized) {
      router.push(Resources.pages.manageListing);
    } else {
      router.push(Resources.pages.promo);
    }
  };

  return (
    <MenuWrapper>
      {isChatSandbox && (
        <DropdownWrapper>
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

      {!authorized && <LineVertical color="#A3A3A3" />}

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

        <LineVertical color="#A3A3A3" />

        <ButtonUnderline
          content="Bạn là nhà tuyển dụng?"
          color="#084AB9"
          onClick={onSwitch}
        />
      </ButtonWrapper>
    </MenuWrapper>
  );
};

export default HeadNav;
