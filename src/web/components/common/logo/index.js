import styled from 'styled-components';

const PromoHeaderLogoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  img {
    width: 100%;
    height: 100%;
  }

  .title {
    font-size: 10px;
    line-height: 15px;
    color: #01163a;
  }
`;

export const EmployerLogo = () => (
  <PromoHeaderLogoWrapper>
    <img src="/logo/employer.svg" />
    <span className="title">Dành cho nhà tuyển dụng</span>
  </PromoHeaderLogoWrapper>
);
