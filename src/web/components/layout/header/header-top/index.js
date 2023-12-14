import { BackIcon, HeaderTopWrapper, Logo } from './style';
import HeadNavBlock from './header-nav';
import HeaderSearch from './header-search';
import { useRouter } from 'next/router';

const HeaderTop = ({ config, filterValues, menuConfig }) => {
  const router = useRouter();

  const onBack = () => {
    router.back();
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

      <HeadNavBlock menuConfig={menuConfig} config={config} />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
