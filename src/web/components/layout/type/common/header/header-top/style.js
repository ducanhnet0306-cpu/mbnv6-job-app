'use client';
import styled, { css } from 'styled-components';
import Image from 'next/image';
import { Resources } from '@/resources';
import { device, size } from '@/styles/break-points';
import Link from 'next/link';
import { normalizeUrl } from '@/utils/common';

const cssHeaderScrollUp = css`
  ${device.down.lg`
    transform: translateY(-100%);
  `}
`;

/* Header Styled */
export const HeaderTopWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  gap: 8px;
  height: 80px;
  background-color: #ffffff;
  ${props => !props.$isVisible && cssHeaderScrollUp}

  ${device.down.lg`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease-in-out;
    z-index: 100;
  `}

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

// TODO: max-width theo content head-nav, hiện tại 480px (width lớn nhất với content ở head-nav - chưa đăng nhập).
// Nếu thay đổi cần set lại max-width này.
// Lí do: Thanh search đang bị dịch chuyển vị trí ở CSR do head-nav k render ở server nên cần fix-content bọc head-nav.
export const HeadNavWrapper = styled.div`
  width: 100%;
  /* max-width: 594px; */

  ${device.down.lg`
    display: none;
  `}
`;

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  cursor: pointer;

  display: ${props =>
    props.config?.desktop?.header?.showLogo === false ? 'none' : 'flex'};

  img {
    display: block;
    max-width: 180px;
    max-height: 30px;
  }

  @media (max-width: ${size.lg}px) {
    a,
    img {
      width: 120px;
      height: 20px;
    }

    display: ${props =>
      props.config?.mobile?.header?.showLogo === false ? 'none' : 'flex'};
  }
`;

// Mobile header case show logo sẽ justify-content space-between nên cần 1 element ở cuối để logo căn giữa.
const MakeLogoCenter = styled.div`
  @media (max-width: ${size.lg - 0.2}px) {
    ${props =>
      props.config?.mobile?.header?.showBack &&
      css`
        width: 20px;
        height: 20px;
      `}

    display: ${props =>
      props.config?.mobile?.header?.showLogo === false ? 'none' : 'block'};
  }
`;

export const Logo = ({ config }) => {
  const onGoHome = e => {
    if (location.pathname === '/') {
      e.preventDefault();
      location.reload();
    }
  };

  return (
    <>
      <LogoWrapper config={config}>
        <Link href={normalizeUrl(Resources.url.rootUrl)} onClick={onGoHome}>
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

      <MakeLogoCenter config={config} />
    </>
  );
};

export const BackIcon = styled.img`
  width: 20px;
  height: 20px;
  display: none;

  @media (max-width: ${size.lg - 0.2}px) {
    display: ${props => (props.$showBack ? 'block' : 'none')};
  }
`;

export const MenuWrapper = styled.div`
  display: flex;
  gap: 12px;

  ${device.up.lg`
    display: none;
  `}

  ${props =>
    !props.config.mobile.header.showOtherBtn &&
    !props.config.mobile.header.showHamburgerMenu &&
    'display: none;'}
`;

export const LeftContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 24px;
  width: 100%;
  align-items: center;
  ${device.down.lg`
    gap: 12px;
    max-width: 100%;
    justify-content: space-between;
  `}
  max-width: calc(100% - 630px - 50px);
  ${props => props?.$hiddenRightIcon && `max-width: calc(100% - 320px)`}
  ${props => !props?.$showTool && `justify-content: space-between;`}
`;

export const RightContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 24px;
  justify-content: flex-end;
  align-items: center;

  ${device.down.lg`
   display: none;
  `}
`;
