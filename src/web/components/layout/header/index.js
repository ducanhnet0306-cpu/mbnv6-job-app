import dynamic from "next/dynamic";
import HeaderTop from "./header-top";
import { HeaderWrapper, HeaderMain } from "./style";
import { useAppContext } from "hooks";

const DynamicHeaderMobile = dynamic(() => import("../header/header-mobile"), {
  ssr: false
});

const Header = () => {
  const {
    state: { layoutConfig }
  } = useAppContext();

  return (
    <>
      <HeaderWrapper layoutConfig={layoutConfig}>
        <HeaderMain layoutConfig={layoutConfig}>
          <HeaderTop layoutConfig={layoutConfig} />
        </HeaderMain>
      </HeaderWrapper>

      <DynamicHeaderMobile />
    </>
  );
};

export default Header;
