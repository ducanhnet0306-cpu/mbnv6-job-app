import dynamic from "next/dynamic";
import HeaderTop from "./header-top";
import { HeaderWrapper, HeaderMain } from "./style";

const DynamicHeaderMobile = dynamic(() => import("../header/header-mobile"), { ssr: false });

const Header = ({ config }) => {
  return (
    <>
      <HeaderWrapper config={config}>
        <HeaderMain config={config}>
          <HeaderTop config={config} />
        </HeaderMain>
      </HeaderWrapper>

      <DynamicHeaderMobile />
    </>
  );
};

export default Header;
