import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Container } from "components/common";
import HeaderTop from "./header-top";
import HeaderBot from "./header-bot";
import { HeaderWrapper, HeaderMain } from "./style";
import { storage } from "browser/storage";
import OneSignalScript from "components/onesignal";
import { Constant } from "resources";
import { useAppContext } from "hooks";

const DynamicHeaderMobile = dynamic(() => import("../header/header-mobile"), {
  ssr: false
});

const Header = props => {
  const { layoutConfig } = props;

  const {
    state: {
      config: { menuTop, menuBottom, menuPersonal },
      authorize: { authorized, self, loginInfo },
      common: { categoryConfig },
      filter: { resultFilter }
    }
  } = useAppContext();

  const listPopular = [];

  const [inboxes, setInboxes] = useState({});
  const [inboxesPublic, setInboxesPublic] = useState({ refresh: true });
  const [inboxesPrivate, setInboxesPrivate] = useState({});

  const [isCanShowNoData, setIsCanShowNoData] = useState(false);
  const [spinner, setSpinner] = useState(false);

  const token = storage.getCache(Constant.storageKey.token);

  const dispatchInboxesPrivate = async () => {
    // const resp = await callApi(inboxesApi.getInboxesPrivate, {id : self.id});
    // setInboxesPrivate(resp || {});
  };

  const getInboxesPublic = async () => {
    // const resp = await inboxesApi.getInboxesPublic();
    // if (resp.success) {
    //   setInboxesPublic(resp.response);
    // }
  };

  useEffect(() => {
    setSpinner(true);
    if (authorized && self.id) {
      dispatchInboxesPrivate();
    } else if (!token) {
      getInboxesPublic();
    }
    if (!isCanShowNoData) {
      setIsCanShowNoData(true);
    }
    setSpinner(false);
    if (self) {
      window.MBN = { ...self };
    }
  }, [self]);

  useEffect(() => {
    setInboxes(authorized ? inboxesPrivate : inboxesPublic);
  }, [inboxesPublic, inboxesPrivate, authorized]);

  return (
    <>
      <HeaderWrapper layoutConfig={layoutConfig}>
        <HeaderMain layoutConfig={layoutConfig}>
          <Container>
            <HeaderTop
              layoutConfig={layoutConfig}
              authorized={authorized}
              self={self}
              mainMenu={menuTop}
              menuMobile={menuBottom}
              menuSub={menuPersonal}
              loginInfo={loginInfo}
              inboxes={inboxes}
              dispatchInboxesPrivate={dispatchInboxesPrivate}
              isCanShowNoData={isCanShowNoData}
              spinner={spinner}
            />
            <HeaderBot
              listPopular={listPopular}
              layoutConfig={layoutConfig}
              authorized={authorized}
              resultFilter={resultFilter}
              self={self}
              categoryConfig={categoryConfig}
            />
          </Container>
        </HeaderMain>
      </HeaderWrapper>
      <DynamicHeaderMobile
        layoutConfig={layoutConfig}
        items={menuBottom}
        self={self}
        menuSub={menuPersonal}
        authorized={authorized}
        loginInfo={loginInfo}
      />
      {authorized ? <OneSignalScript /> : null}
    </>
  );
};

export default Header;
