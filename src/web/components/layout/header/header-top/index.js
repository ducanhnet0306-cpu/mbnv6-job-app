import { useState, useEffect } from "react";
import {
  HeaderTopWrapper,
  Logo,
  SearchWrapper,
  SearchInput,
  SearchButton,
  SearchInner
} from "./style";
import { Resources } from "resources";
import { useRouter } from "next/router";
import HeadNavBlock from "./header-nav";
import BackgroundImageStatic from "components/common/background-image";

const HeaderTop = props => {
  const {
    authorized,
    self,
    mainMenu,
    menuSub,
    inboxes,
    dispatchInboxesPrivate,
    isCanShowNoData,
    spinner,
    layoutConfig
  } = props;

  const router = useRouter();

  const [isActiveLogout, setActiveLogout] = useState(false);
  const [useLogout, setUseLogout] = useState(false);

  const [menuListItem, setMenuListItem] = useState([]);
  const [returnUrl, setReturnUrl] = useState("");

  let listMenuAuth = [];
  listMenuAuth = mainMenu.filter(item => {
    if (authorized && item.is_auth) {
      return item;
    } else if (!authorized && item.is_anonymous) {
      return item;
    }
  });

  useEffect(() => {
    if (authorized) {
      setUseLogout(true);
      setMenuListItem(menuSub);
    } else {
      setMenuListItem(menuSub.filter(item => item.is_anonymous));
    }
  }, [authorized]);

  useEffect(() => {
    let currentUrl = encodeURIComponent(window.location.href);
    if (
      router.route != Resources.pages.login &&
      router.route != Resources.pages.register
    ) {
      setReturnUrl(currentUrl.toString());
    }
  }, [router]);

  const onClickRouter = item => {
    if (item.code == "sign_in") {
      router.push(`${item.url}?returnUrl=${returnUrl}`);
    } else {
      router.push({
        pathname: item.url ?? "#"
      });
    }
  };

  return (
    <HeaderTopWrapper layoutConfig={layoutConfig}>
      <Logo />

      <SearchWrapper layoutConfig={layoutConfig}>
        <SearchInner>
          <SearchInput>
            <BackgroundImageStatic
              className="search-icon"
              widthSize="24px"
              heightSize="24px"
              position="-548px -109px"
            />
            <input type="text" placeholder="Tìm kiếm" />
          </SearchInput>
          <SearchButton>
            <span>Tìm ngay</span>
            <BackgroundImageStatic
              className="mobile-search-icon"
              widthSize="20px"
              heightSize="20px"
              position="-550px -109px"
            />
          </SearchButton>
        </SearchInner>
      </SearchWrapper>

      <HeadNavBlock
        listMenuAuth={listMenuAuth}
        useLogout={useLogout}
        menuListItem={menuListItem}
        isActiveLogout={isActiveLogout}
        setActiveLogout={setActiveLogout}
        inboxes={inboxes}
        spinner={spinner}
        isCanShowNoData={isCanShowNoData}
        authorized={authorized}
        dispatchInboxesPrivate={dispatchInboxesPrivate}
        onClickRouter={onClickRouter}
        self={self}
      />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
