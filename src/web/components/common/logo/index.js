import { size } from '@/styles/break-points';
import styled from 'styled-components';

const PromoHeaderLogoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  display: ${props =>
    !props.config
      ? 'flex'
      : props.config.desktop?.header?.showLogo
      ? 'flex'
      : 'none'};

  img {
    width: 100%;
    height: 100%;
  }

  .title {
    font-size: 10px;
    line-height: 15px;
    color: #01163a;
  }

  @media (max-width: ${size.lg}px) {
    display: ${props =>
      !props.config
        ? 'flex'
        : props.config.mobile?.header?.showLogo
        ? 'flex'
        : 'none'};
  }
`;

export const EmployerLogo = ({ config }) => (
  <PromoHeaderLogoWrapper config={config}>
    <img src="/logo/employer.svg" />
    <span className="title">Dành cho nhà tuyển dụng</span>
  </PromoHeaderLogoWrapper>
);
