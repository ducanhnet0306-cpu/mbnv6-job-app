import { HeaderTopWrapper, Logo } from "./style";
import HeadNavBlock from "./header-nav";
import HeaderSearch from "./header-search";

const HeaderTop = ({ config}) => {
  
  return (
    <HeaderTopWrapper config={config}>
      <Logo />

      <HeaderSearch config={config} />

      <HeadNavBlock />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
