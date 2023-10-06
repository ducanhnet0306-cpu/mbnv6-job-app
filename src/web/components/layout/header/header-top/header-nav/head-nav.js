import {
  handleOutSideClickMenu,
  toastUnimplementFeature
} from '@/utils/common';
import {
  MenuWrapper,
  TopbarIcon,
  ButtonWrapper,
  LoginButton,
  UserWrapper,
  AddPostingButton,
  Notification,
  TopbarWrapper
} from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';

const RightTopbarIcon = ({ icon, onClick, isOpen, setIsOpen, notifyRef }) => (
  <TopbarWrapper>
    <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
    {isOpen && (
      <Notification
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        notifyRef={notifyRef}
      />
    )}
  </TopbarWrapper>
);

const TopbarUser = () => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  if (authorized) {
    const avatar = self.image_url || Resources.images.defaultAvatar;
    return (
      <UserWrapper>
        <span className="avatar">
          <img src={avatar} alt="avatar" />
        </span>
        <img src="/icons/chevron-down.svg" width="20px" height="20px" />
      </UserWrapper>
    );
  }

  return <LoginButton onClick={toastUnimplementFeature}>Đăng nhập</LoginButton>;
};

const HeadMenuControl = ({ authorized, self }) => {
  const notifyRef = useRef(null);
  const router = useRouter();

  // const [isOpenNotify, setIsOpenNotify] = handleOutSideClickMenu(
  //   notifyRef,
  //   false
  // );

  const [isOpenNotify, setIsOpenNotify] = useState(false);

  // useEffect(() => {
  //   setIsOpenNotify(false);
  // }, [router]);

  // useEffect(() => {
  //   setIsOpenNotify(true);
  // }, [isOpenNotify]);

  const openNotify = () => {
    setIsOpenNotify(!isOpenNotify);
  };

  return (
    <MenuWrapper>
      <RightTopbarIcon
        icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
      />

      <RightTopbarIcon
        icon={<img src="/icons/bell.svg" width="20px" height="20px" />}
        onClick={openNotify}
        isOpen={isOpenNotify}
        setIsOpen={setIsOpenNotify}
        notifyRef={notifyRef}
      />

      <ButtonWrapper>
        <TopbarUser authorized={authorized} self={self} />

        <AddPostingButton onClick={toastUnimplementFeature}>
          Đăng tin
          <img src="/icons/post.svg" width="20px" height="20px" />
        </AddPostingButton>
      </ButtonWrapper>
    </MenuWrapper>
  );
};

export default HeadMenuControl;
