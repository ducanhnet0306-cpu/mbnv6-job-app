import styled, { css } from 'styled-components';
import Image from 'next/image';
import { Resources } from 'resources';
import { device, size } from 'styles/break-points';
import { useRouter } from 'next/router';

const cssHeaderScrollUp = css`
  ${device.down.lg`
    transform: translateY(-100%);
  `}
`;

const cssHeaderScrollDown = css`
  ${device.down.lg`
    transform: translateY(0);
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
  ${props => (props.isVisible ? cssHeaderScrollDown : cssHeaderScrollUp)}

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
  max-width: 480px;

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
  const router = useRouter();

  const reloadPage = () => {
    if (location.pathname === '/') {
      window.location.reload();
    } else {
      router.push(Resources.url.rootUrl);
    }
  };
  return (
    <LogoWrapper config={config}>
      <div onClick={reloadPage}>
        <Image
          src={Resources.icon.logo}
          alt="Việc làm"
          title="Việc làm"
          width={180}
          height={30}
          unoptimized={true}
          priority={true}
        />
      </div>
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
