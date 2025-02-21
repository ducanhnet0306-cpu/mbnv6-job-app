import dynamic from 'next/dynamic';
import HeaderTop from './header-top';
import { HeaderWrapper, HeaderMain } from './style';
import HamburgerMenu from '../../common/header/header-top/hamburger-menu';

const DynamicHeaderMobile = dynamic(() => import('../../../menu-bottom'), {
  ssr: false
});

const Header = ({ config, menuConfig }) => {
  return (
    <>
      <HeaderWrapper config={config}>
        <HeaderMain config={config}>
          <HeaderTop config={config} menuConfig={menuConfig} />
        </HeaderMain>
      </HeaderWrapper>

      <DynamicHeaderMobile config={config} menuConfig={menuConfig} />
    </>
  );
};

export default Header;
