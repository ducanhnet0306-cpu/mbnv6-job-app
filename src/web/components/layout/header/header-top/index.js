import { HeaderTopWrapper, Logo } from "./style";
import HeadNavBlock from "./header-nav";
import HeaderSearch from "./header-search";

const HeaderTop = ({ layoutConfig }) => {
  return (
    <HeaderTopWrapper layoutConfig={layoutConfig}>
      <Logo />

      <HeaderSearch layoutConfig={layoutConfig} />

      <HeadNavBlock />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
