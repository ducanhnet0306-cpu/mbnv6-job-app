import styled from "styled-components";
import Link from "next/link";
import Image from "next/image";
import { Resources } from "resources";
import { device, size } from "styles/break-points";
import { displayMobile, displayPC } from "components/common";

/* Header Styled */
export const HeaderTopWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  height: 80px;

  @media screen and (max-width: ${size.md}px) {
    height: 50px;
    padding: 0 16px;
    justify-content: ${props =>
      props.layoutConfig.mobile.header.showSearch ? "space-between" : "center"};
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

export const SearchWrapper = styled.div`
  display: none;

  ${props => (props.layoutConfig.desktop.header.showSearch ? displayPC : null)}
  ${props =>
    props.layoutConfig.mobile.header.showSearch ? displayMobile : null}
`;

export const SearchInner = styled.div`
  display: flex;
  height: 40px;

  ${device.down.md`
    height: 32px;
  `}
`;

export const SearchInput = styled.div`
  display: flex;
  gap: 8px;
  padding: 6px 16px;
  width: 360px;
  border: solid 1px #ecedef;
  border-radius: 4px 0px 0px 4px;

  input {
    width: 100%;
    color: #b1b3b5;
    font-size: 16px;
    font-weight: 400;
    line-height: 22px;

    &::placeholder {
      color: #b1b3b5;
    }

    ${device.down.md`
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
    `}
  }

  ${device.down.md`
    padding: 3px 6px;
    width: 92px;

    .search-icon {
      display: none;
    }
  `}
`;

export const SearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border: solid 1px #ecedef;
  border-radius: 0px 4px 4px 0px;
  color: #084ab9;
  background-color: #fff;

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  letter-spacing: 0em;

  .mobile-search-icon {
    display: none;
  }

  ${device.down.md`
    background-color: #084AB9;
    width: 41px;
    padding: 0;

    span {
      display: none;
    }

    .mobile-search-icon {
      display: block
    }
  `}
`;
