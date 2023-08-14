import styled from "styled-components";
import Link from "next/link";
import Image from "next/image";
import { Resources } from "resources";
import { device, size } from "styles/break-points";

/* Header Styled */
export const HeaderTopWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  height: 80px;

  @media (max-width: ${size.md}px) {
    height: 50px;
    padding: 0 16px;
    justify-content: ${props =>
      props.config.mobile.header.showSearch ||
      props.config.mobile.header.showBack
        ? "space-between"
        : "center"};
  }
`;

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  height: 100%;

  ${device.down.md`
    a, img {
      width: 123px;
      height: 20px;
    }
  `}
`;

export const Logo = () => {
  return (
    <LogoWrapper>
      <Link href={`${Resources.url.rootUrl}/`}>
        <Image
          src={Resources.icon.logo}
          alt="Mua bán bất động sản"
          title="Mua bán bất động sản"
          width={252}
          height={42}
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
    display: ${props => (props.showBack ? "block" : "none")};
  }
`;
