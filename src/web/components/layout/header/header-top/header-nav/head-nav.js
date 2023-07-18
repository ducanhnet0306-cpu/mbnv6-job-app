// import AccountLogout from "components/account/account-logout";
import BackgroundImageStatic from "components/common/background-image";
import { Fragment, useEffect, useRef, useState } from "react";
import { Constant, Resources } from "resources";
import { bodyOverflow, handleOutSideClickMenu } from "utils/common";
import HeaderNotify from "components/layout/header/header-top/header-notify";
import {
  NavbarItem,
  NavbarWrapper,
  NavbarItemHead,
  NavbarItemLogout,
  TotalNotification,
  MenuWrapper,
  MenuItemWrapper,
  ButtonRouting,
  TopbarIcon,
  ButtonWrapper,
  OutlineButtonRouting,
  UserWrapper
} from "./style";
// import ModalNotifyDetail from "components/account/notification/modal-detail";
import { useRouter } from "next/router";

const HeadNav = props => {
  const { menuSub, setActiveLogout, openNav, self } = props;
  const listItem = menuSub.map(item => {
    return (
      <Fragment key={item.id}>
        {item.code != "sign_out" ? (
          <>
            {item.auth_type == "" || item.auth_type == self.auth_type ? (
              <NavbarItem key={item.id} item={item} onClickNav={openNav} />
            ) : null}
          </>
        ) : (
          <NavbarItemHead key={item.id} onClick={() => setActiveLogout(true)}>
            <NavbarItemLogout item={item} />
          </NavbarItemHead>
        )}
      </Fragment>
    );
  });
  return <NavbarWrapper>{listItem}</NavbarWrapper>;
};

const RightTopbarIcon = ({ icon, onClick }) => (
  <TopbarIcon onClick={onClick}>{icon}</TopbarIcon>
);

const TopbarUser = ({ authorized, self }) => {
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

const HeadMenuControl = props => {
  const {
    listMenuAuth,
    useLogout,
    menuListItem,
    isActiveLogout,
    setActiveLogout,
    inboxes,
    spinner,
    isCanShowNoData,
    authorized,
    dispatchInboxesPrivate,
    onClickRouter,
    self
  } = props;

  const navRef = useRef(null);
  const notifyRef = useRef(null);
  const [isOpenNav, setOpenNav] = handleOutSideClickMenu(navRef, false);
  const [isOpenNotify, setIsOpenNotify] = handleOutSideClickMenu(
    notifyRef,
    false
  );
  const [activeModalNotifyDetail, setActiveModalNotifyDetail] = useState(null);
  const [selectedItem, setSelectedItem] = useState({});
  const router = useRouter();

  useEffect(() => {
    setIsOpenNotify(false);
  }, [router]);

  useEffect(() => {
    bodyOverflow(activeModalNotifyDetail);
    if (!activeModalNotifyDetail && activeModalNotifyDetail != null) {
      setIsOpenNotify(true);
    }
  }, [activeModalNotifyDetail]);

  const handleClickNotify = item => {
    if (item.action == "popup") {
      setActiveModalNotifyDetail(true);
      setSelectedItem(item);
    } else {
      item.target_url
        ? (window.location.href = item.target_url)
        : router.push(Resources.pages.accountNotification);
    }
  };

  const openNav = () => {
    setOpenNav(!isOpenNav);
  };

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
