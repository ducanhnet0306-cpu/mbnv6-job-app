import styled from "styled-components"
import Link from "next/link"
import Image from "next/image"

import { device } from "styles/break-points"
import { Resources} from "resources"

/* Header Styled */
export const NavBar = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  ${device.down.lg`
    height: 50px;
  `};

  ${device.up.lg`
    height: 48px;
  `};
`;

const LogoWrapper = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: start;
  height: 100%;
  img, a {
    width: 160px;
    height: 24px;
  }
  ${device.up.lg`
    flex: 3;
    img {
      width: 240px;
      height: 36px;
    }
  `};
`;
export const Logo = () => {
  return (
    <LogoWrapper>
      <Link href={`${Resources.url.rootUrl}/`}>
        <Image
          src={Resources.icon.logo}
          alt="Mua bán bất động sản"
          title="Mua bán bất động sản"
          width={240}
          height={36}
          unoptimized={true}
          priority={true}
        />
      </Link>
    </LogoWrapper>
  );
};

export const MenuWrapper = styled.ul`
  display: flex;
  flex: 9;
  align-items: center;
  justify-content: flex-end;
  list-style: none;

  padding: 0;
  margin: 0;
  ${device.down.lg`
    display: none;
    flex: 0;
  `};

  ${device.up.lg`
    height: 48px;
  `};
`;
