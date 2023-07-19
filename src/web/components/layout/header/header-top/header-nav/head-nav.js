import BackgroundImageStatic from "components/common/background-image";
import {
  MenuWrapper,
  ButtonRouting,
  TopbarIcon,
  ButtonWrapper,
  OutlineButtonRouting,
  UserWrapper
} from "./style";
import { useAppContext } from "context";

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const TopbarUser = () => {
  const {
    state: {
      authorize: { authorized, self }
    }
  } = useAppContext();

  if (authorized) {
    return (
      <UserWrapper>
        <span className="avatar">
          <img src={self.image_url} alt="avatar" />
        </span>
        <BackgroundImageStatic
          widthSize="20px"
          heightSize="20px"
          position="-19px -18px"
        />
      </UserWrapper>
    );
  }

  return <OutlineButtonRouting>Đăng nhập</OutlineButtonRouting>;
};

const HeadMenuControl = ({ authorized, self }) => {
  return (
    <MenuWrapper>
      <RightTopbarIcon
        icon={
          <BackgroundImageStatic
            widthSize="20px"
            heightSize="20px"
            position="-373px -196px"
          />
        }
      />

      <RightTopbarIcon
        icon={
          <BackgroundImageStatic
            widthSize="20px"
            heightSize="20px"
            position="-373px -196px"
          />
        }
      />

      <ButtonWrapper>
        <TopbarUser authorized={authorized} self={self} />

        <ButtonRouting>
          Đăng tin
          <BackgroundImageStatic
            widthSize="20px"
            heightSize="20px"
            position="-287px -198px"
          />
        </ButtonRouting>
      </ButtonWrapper>
    </MenuWrapper>
  );
};

export default HeadMenuControl;
