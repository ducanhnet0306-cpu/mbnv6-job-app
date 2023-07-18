import { HeaderTopWrapper, Logo } from "./style";
import HeadNavBlock from "./header-nav";
import HeaderSearch from "./header-search";
import { useAppContext } from "hooks";

const HeaderTop = () => {
  const {
    state: { layoutConfig }
  } = useAppContext();

  return (
    <HeaderTopWrapper layoutConfig={layoutConfig}>
      <Logo />

      <HeaderSearch layoutConfig={layoutConfig} />

      <HeadNavBlock />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
