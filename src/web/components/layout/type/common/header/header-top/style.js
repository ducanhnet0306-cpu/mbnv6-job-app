import styled from 'styled-components';
import Image from 'next/image';
import { Resources } from 'resources';
import { device, size } from 'styles/break-points';
import Link from 'next/link';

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

  img {
    display: block;
  }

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

// Mobile header case show logo sẽ justify-content space-between nên cần 1 element ở cuối để logo căn giữa.
const MakeLogoCenter = styled.div`
  @media (max-width: ${size.lg - 0.2}px) {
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

  // Client tự động thêm "/" ở cuối nên xảy ra lỗi mismatch hydrated.
  const normalizeUrl = url => (url.endsWith('/') ? url : `${url}/`);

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

  @media (max-width: ${size.lg}px) {
    display: ${props => (props.showBack ? 'block' : 'none')};
  }
`;
