'use client';
import dynamic from 'next/dynamic';
import HeaderTop from './header-top';
import { HeaderWrapper, HeaderMain } from './style';

const DynamicHeaderMobile = dynamic(() => import('../../../menu-bottom'), {
  ssr: false
});

const Header = ({ config, menuConfig, filterValues }) => {
  return (
    <>
      <HeaderWrapper config={config}>
        <HeaderMain config={config}>
          <HeaderTop
            config={config}
            filterValues={filterValues}
            menuConfig={menuConfig}
          />
        </HeaderMain>
      </HeaderWrapper>

      <DynamicHeaderMobile config={config} menuConfig={menuConfig} />
    </>
  );
};

export default Header;
