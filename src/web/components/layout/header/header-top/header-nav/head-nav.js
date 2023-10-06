import { toastUnimplementFeature } from '@/utils/common';
import {
  MenuWrapper,
  TopbarIcon,
  ButtonWrapper,
  LoginButton,
  UserMenuItem,
  AddPostingButton,
  UserMenuWrapper,
  UserWrapper
} from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { createRef, useEffect, useRef, useState } from 'react';
import PersonalMenu from '@/components/common/personal-menu';
import { jobseekerServices } from '@/services';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const TopbarUser = () => {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const [jobseeker, setJobseeker] = useState(null);

  const ref = useRef(null);

  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  useEffect(() => {
    getJobseeker();
  }, []);

  useEffect(() => {
    setShowMenu(false);
  }, [router.asPath]);

  const getJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
    }
  };

  useOnClickOutside(ref, () => {
    if (showMenu) {
      setShowMenu(false);
    }
  });

  if (authorized) {
    const avatar = self.image_url || Resources.images.defaultAvatar;
    return (
      <UserWrapper>
        <UserMenuItem onClick={() => setShowMenu(!showMenu)}>
          <span className="avatar">
            <img src={avatar} alt="avatar" />
          </span>
          <img src="/icons/chevron-down.svg" width="20px" height="20px" />
        </UserMenuItem>

        {showMenu && (
          <UserMenuWrapper ref={ref}>
            <div className="scroll">
              <PersonalMenu
                self={self}
                authorized={authorized}
                jobseeker={jobseeker}
              />
            </div>
          </UserMenuWrapper>
        )}
      </UserWrapper>
    );
  }

  const onLogin = () => {
    router.push(Resources.pages.login(router.asPath));
  };

  return <LoginButton onClick={onLogin}>Đăng nhập</LoginButton>;
};

const HeadMenuControl = () => {
  return (
    <MenuWrapper>
      <RightTopbarIcon
        icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
      />

      <RightTopbarIcon
        icon={<img src="/icons/bell.svg" width="20px" height="20px" />}
      />

      <ButtonWrapper>
        <TopbarUser />

        <AddPostingButton onClick={toastUnimplementFeature}>
          Đăng tin
          <img src="/icons/post.svg" width="20px" height="20px" />
        </AddPostingButton>
      </ButtonWrapper>
    </MenuWrapper>
  );
};

export default HeadMenuControl;
