import { Resources } from '@/resources';
import { size } from '@/styles/break-points';
import { normalizeUrl } from '@/utils/common';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';

const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  cursor: pointer;

  display: ${props =>
    !props.config
      ? 'flex'
      : props.config.desktop?.header?.showLogo
      ? 'flex'
      : 'none'};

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

export const EmployerLogo = ({ config, isGoHome = true }) => {
  const onGoHome = e => {
    if (location.pathname === '/') {
      e.preventDefault();
      location.reload();
    }
  };

  const Logo = () => (
    <Image
      src={Resources.icon.logo}
      alt="Việc làm"
      title="Việc làm"
      width={180}
      height={30}
      unoptimized={true}
      priority={true}
    />
  );

  return (
    <LogoWrapper config={config}>
      {isGoHome ? (
        <Link href={normalizeUrl(Resources.url.rootUrl)} onClick={onGoHome}>
          <Logo />
        </Link>
      ) : (
        <Logo />
      )}
    </LogoWrapper>
  );
};
