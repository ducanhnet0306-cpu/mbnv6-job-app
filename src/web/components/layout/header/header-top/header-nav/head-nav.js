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
  ButtonRouting
} from "./style";
// import ModalNotifyDetail from "components/account/notification/modal-detail";
import { useRouter } from "next/router";

const HeadNav = (props) => {
  const { menuSub, setActiveLogout, openNav, self } = props;
  const listItem = menuSub.map((item) => {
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

const HeadMenuControl = (props) => {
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
  const [isOpenNotify, setIsOpenNotify] = handleOutSideClickMenu(notifyRef, false);
  const [activeModalNotifyDetail, setActiveModalNotifyDetail] = useState(null)
  const [selectedItem, setSelectedItem]  = useState({})
  const router = useRouter()

  useEffect(() => {
    setIsOpenNotify(false)
  }, [router])

  useEffect(() => {
    bodyOverflow(activeModalNotifyDetail)
    if (!activeModalNotifyDetail && activeModalNotifyDetail != null) {
      setIsOpenNotify(true)
    }
  }, [activeModalNotifyDetail])

  const handleClickNotify = (item) => {
    if (item.action == "popup") {
      setActiveModalNotifyDetail(true)
      setSelectedItem(item)
    } else {
      item.target_url ? window.location.href = item.target_url : router.push(Resources.pages.accountNotification)
    }
  }

  const openNav = () => {
    setOpenNav(!isOpenNav);
  }

  const listMenu = listMenuAuth.map((item) => {
    return (
      <MenuItemWrapper key={item.id}>
        {(() => {
          if (item.code == Constant.menu.code.personal) {
            return (
              <>
                <ButtonRouting onClick={openNav}>
                  <BackgroundImageStatic
                    widthSize={'20px'}
                    heightSize={'20px'}
                    margin="margin-right: 5px;"
                    position={"-144px -80px"}
                  />
                  {authorized ? self.full_name || self.phone : item.name}
                </ButtonRouting>
                {isOpenNav && (
                  <div ref={navRef}>
                    <HeadNav
                      openNav={openNav}
                      menuSub={menuListItem}
                      setActiveLogout={setActiveLogout}
                      self={self}
                    />
                  </div>
                )}
                {/* {(useLogout && isActiveLogout) && (
                  <AccountLogout
                    isActive={isActiveLogout}
                    setActive={setActiveLogout}
                  />
                )} */}
              </>
            );
          } else if (item.code == Constant.menu.code.notification) {
            return (
              <>
                <ButtonRouting onClick={() => setIsOpenNotify(!isOpenNotify)}>
                  <BackgroundImageStatic
                    widthSize={'20px'}
                    heightSize={'20px'}
                    margin="margin-right: 5px;"
                    position={"-144px -50px"}
                  />
                  {item.name}
                  {inboxes.total > 0 ? (
                    <TotalNotification
                      total={inboxes.total > 99 ? "99+" : inboxes.total}
                    />
                  ) : null}
                </ButtonRouting>
                {isOpenNotify && (
                  <div ref={notifyRef}>
                    <HeaderNotify
                      inboxes={inboxes}
                      spinner={spinner}
                      isCanShowNoData={isCanShowNoData}
                      dispatchInboxesPrivate={dispatchInboxesPrivate}
                      handleClickNotify={handleClickNotify}
                    />
                    {/* {activeModalNotifyDetail &&
                      <ModalNotifyDetail
                        isActive={activeModalNotifyDetail}
                        setIsActive={setActiveModalNotifyDetail}
                        selectedItem={selectedItem}
                      />
                    } */}
                  </div>
                )}
              </>
            );
          } else {
            return (
              <ButtonRouting onClick={() => onClickRouter(item)} key={item.id}>
                <BackgroundImageStatic
                  widthSize={'20px'}
                  heightSize={'20px'}
                  margin="margin-right: 5px;"
                  position={item.code == "sign_in" ? "-144px -110px" : "-144px -20px"}
                />
                {item.name}
              </ButtonRouting>
            );
          }
        })()}
      </MenuItemWrapper>
    );
  });

  return <MenuWrapper>{listMenu}</MenuWrapper>;
};

export default HeadMenuControl;
