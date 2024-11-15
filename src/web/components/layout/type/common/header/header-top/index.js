import { BackIcon, HeaderTopWrapper, Logo, MenuWrapper } from './style';
import HeadNavBlock from './header-nav';
import HeaderSearch from './header-search';
import { useRouter } from 'next/router';
import HamburgerMenu from './hamburger-menu';
import OtherBtn from './other-btn';

const HeaderTop = ({ config, filterValues, menuConfig }) => {
  const router = useRouter();

  const onBack = () => {
    if (history.length === 1) {
      router.push('/');
    } else {
      router.back();
    }
  };

  return (
    <HeaderTopWrapper config={config}>
      <BackIcon
        src="/icons/chevron-left.svg"
        alt="back"
        showBack={config.mobile.header.showBack}
        onClick={onBack}
      />

      <Logo config={config} />

      <span />

      <HeaderSearch config={config} filterValues={filterValues} />

      <MenuWrapper>
        <OtherBtn config={config} />

        <HamburgerMenu config={config} menuConfig={menuConfig} />
      </MenuWrapper>

      <HeadNavBlock menuConfig={menuConfig} config={config} />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
