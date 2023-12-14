import styled from 'styled-components';
import Link from 'next/link';
import Image from 'next/image';
import { Resources } from 'resources';
import { device, size } from 'styles/break-points';

/* Header Styled */
export const HeaderTopWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;

  @media (max-width: ${size.lg}px) {
    padding: 16px 12px;
    justify-content: ${props =>
      props.config.mobile.header.showSearch ||
      props.config.mobile.header.showBack ||
      props.config.mobile.header.showChat
        ? 'space-between'
        : 'center'};
  }
`;

const displayMobile = `
  ${device.down.lg`
    display: none;
  `}
`;

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;

  ${props =>
    props.config?.mobile?.header?.showSearch &&
    props.config?.mobile?.header?.showChat
      ? displayMobile
      : null}
  ${device.down.lg`
    a, img {
      width: 123px;
      height: 20px;
    }
  `}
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
