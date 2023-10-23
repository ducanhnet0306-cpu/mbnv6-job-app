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
  NotifyWrapper
} from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import PersonalMenu, { JobseekerCard } from '@/components/common/personal-menu';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import Notification from '@/components/common/notification';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const TopbarUser = ({ authorized, self, menuConfig, config }) => {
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
              <JobseekerCard self={self} authorized={authorized} />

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
            <Notification />
          </div>
        </NotifyWrapper>
      )}
    </DropdownWrapper>
  );
};

const HeadNav = ({ menuConfig, config }) => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  return (
    <MenuWrapper>
      <RightTopbarIcon
        icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
      />

      <TopbarNotification authorized={authorized} self={self} />

      <ButtonWrapper>
        <TopbarUser
          authorized={authorized}
          self={self}
          menuConfig={menuConfig}
          config={config}
        />

        <AddPostingButton onClick={toastUnimplementFeature}>
          Đăng tin
          <img src="/icons/post.svg" width="20px" height="20px" />
        </AddPostingButton>
      </ButtonWrapper>
    </MenuWrapper>
  );
};

export default HeadNav;
