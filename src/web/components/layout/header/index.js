import dynamic from "next/dynamic";
import HeaderTop from "./header-top";
import { HeaderWrapper, HeaderMain } from "./style";
import { useAppContext } from "hooks";

const DynamicHeaderMobile = dynamic(() => import("../header/header-mobile"), {
  ssr: false
});

const Header = props => {
  const { layoutConfig } = props;

  const {
    state: {
      config: { menuBottom, menuPersonal },
      authorize: { authorized, self, loginInfo }
    }
  } = useAppContext();

  return (
    <>
      <HeaderWrapper layoutConfig={layoutConfig}>
        <HeaderMain layoutConfig={layoutConfig}>
          <HeaderTop layoutConfig={layoutConfig} />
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
    </>
  );
};

export default Header;
