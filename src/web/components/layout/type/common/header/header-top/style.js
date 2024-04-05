import styled from 'styled-components';
import Link from 'next/link';
import Image from 'next/image';
import { Resources } from 'resources';
import { size } from 'styles/break-points';
import { useRouter } from 'next/router';

/* Header Styled */
export const HeaderTopWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  gap: 8px;
  height: 80px;

  @media (max-width: ${size.lg}px) {
    height: 57px;
    padding: 10px 12px;

    justify-content: ${props =>
      props.config.mobile.header.showSearch ||
      props.config.mobile.header.showBack ||
      props.config.mobile.header.showHamburgerMenu
        ? 'space-between'
        : 'center'};
  }
`;

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;

  display: ${props =>
    props.config?.desktop?.header?.showLogo === false ? 'none' : 'flex'};

  @media (max-width: ${size.lg}px) {
    a,
    img {
      width: 123px;
      height: 20px;
    }

    display: ${props =>
      props.config?.mobile?.header?.showLogo === false ? 'none' : 'flex'};
  }
`;

export const Logo = ({ config }) => {
  const reloadPage = () => {
    if (location.pathname === '/') {
      window.location.reload();
    }
  };

  return (
    <LogoWrapper config={config}>
      <Link href={`${Resources.url.rootUrl}/`} onClick={reloadPage}>
        <Image
          src={Resources.icon.logo}
          alt="Việc làm"
          title="Việc làm"
          width={180}
          height={30}
          unoptimized={true}
          priority={true}
        />
      </Link>
    </LogoWrapper>
  );
};

export const BackIcon = styled.img`
  width: 20px;
  height: 20px;
  display: none;

  @media (max-width: ${size.lg}px) {
    display: ${props => (props.showBack ? 'block' : 'none')};
  }
`;
