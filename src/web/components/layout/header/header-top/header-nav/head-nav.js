import { toastUnimplementFeature } from '@/utils/common';
import {
  MenuWrapper,
  TopbarIcon,
  ButtonWrapper,
  LoginButton,
  UserWrapper,
  AddPostingButton
} from './style';
import { useAppContext } from 'context';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const TopbarUser = () => {
  const router = useRouter();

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

  const onLogin = () => {
    router.push(Resources.pages.login(router.asPath));
  };

  return <LoginButton onClick={onLogin}>Đăng nhập</LoginButton>;
};

const HeadMenuControl = ({ authorized, self }) => {
  return (
    <MenuWrapper>
      <RightTopbarIcon
        icon={<img src="/icons/heart.svg" width="20px" height="20px" />}
      />

      <RightTopbarIcon
        icon={<img src="/icons/bell.svg" width="20px" height="20px" />}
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
