import { BackIcon, HeaderTopWrapper } from './style';
import HeadNavBlock from './header-nav';
import { useRouter } from 'next/router';
import { EmployerLogo } from '@/components/common/logo';

const HeaderTop = ({ config, menuConfig }) => {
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

      <EmployerLogo config={config} />

      <span />

      <HeadNavBlock menuConfig={menuConfig} config={config} />
    </HeaderTopWrapper>
  );
};

export default HeaderTop;
