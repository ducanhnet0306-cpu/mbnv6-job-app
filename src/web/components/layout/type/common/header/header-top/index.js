import { BackIcon, HeaderTopWrapper, Logo } from './style';
import HeadNavBlock from './header-nav';
import HeaderSearch from './header-search';
import { useRouter } from 'next/router';
import HamburgerMenu from './hamburger-menu';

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

      <HamburgerMenu config={config} menuConfig={menuConfig} />

      <HeadNavBlock menuConfig={menuConfig} config={config} />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
