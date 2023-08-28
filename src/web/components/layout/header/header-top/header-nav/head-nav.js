import { toastUnimplementFeature } from '@/utils/common';
import {
  MenuWrapper,
  ButtonRouting,
  TopbarIcon,
  ButtonWrapper,
  OutlineButtonRouting,
  UserWrapper
} from './style';
import { useAppContext } from 'context';

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const TopbarUser = () => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  if (authorized) {
    return (
      <UserWrapper>
        <span className="avatar">
          <img src={self.image_url} alt="avatar" />
        </span>
        <img src="/icons/chevron-down.svg" width="20px" height="20px" />
      </UserWrapper>
    );
  }

  return (
    <OutlineButtonRouting onClick={toastUnimplementFeature}>
      Đăng nhập
    </OutlineButtonRouting>
  );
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

        <ButtonRouting onClick={toastUnimplementFeature}>
          Đăng tin
          <img src="/icons/post.svg" width="20px" height="20px" />
        </ButtonRouting>
      </ButtonWrapper>
    </MenuWrapper>
  );
};

export default HeadMenuControl;
