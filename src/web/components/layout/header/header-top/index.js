import { useState, useEffect } from "react";
import { NavBar, Logo } from "./style";
import { Resources } from "resources";
import { useRouter } from "next/router";
import HeadNavBlock from "./header-nav";

const HeaderTop = (props) => {
  const { authorized, self, mainMenu, menuSub, inboxes, dispatchInboxesPrivate, isCanShowNoData, spinner } = props;
  const router = useRouter();

  const [isActiveLogout, setActiveLogout] = useState(false);
  const [useLogout, setUseLogout] = useState(false);

  const [menuListItem, setMenuListItem] = useState([]);
  const [returnUrl, setReturnUrl] = useState('');

  let listMenuAuth = [];
  listMenuAuth = mainMenu.filter((item) => {
    if (authorized && item.is_auth) {
      return item;
    } else if (!authorized && item.is_anonymous) {
      return item;
    }
  });

  useEffect(() => {
    if (authorized) {
      setUseLogout(true);
      setMenuListItem(menuSub)
    } else {
      setMenuListItem(menuSub.filter((item) => item.is_anonymous))
    }
  }, [authorized])



  useEffect(() => {
    let currentUrl = encodeURIComponent(window.location.href)
    if (router.route != Resources.pages.login && router.route != Resources.pages.register) {
      setReturnUrl(currentUrl.toString())
    }
  }, [router])

  const onClickRouter = (item) => {
    if (item.code == 'sign_in') {
      router.push(`${item.url}?returnUrl=${returnUrl}`);
    } else {
      router.push({
        pathname: item.url ?? "#",
      })
    }
  }

  return (
    <NavBar>
      <Logo />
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
    </NavBar>
  );
};

export default HeaderTop;