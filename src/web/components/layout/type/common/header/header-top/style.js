import styled from 'styled-components';
import Link from 'next/link';
import Image from 'next/image';
import { Resources } from 'resources';
import { size } from 'styles/break-points';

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
  return (
    <LogoWrapper config={config}>
      <Link href={`${Resources.url.rootUrl}/`}>
        <Image
          src={Resources.icon.logo}
          alt="Mua bán bất động sản"
          title="Mua bán bất động sản"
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
