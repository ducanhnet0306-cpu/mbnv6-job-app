import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const OrganizationDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 70px;
`;

export const BackWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  margin: 16px 0;

  > span {
    font-family: Arial;
    font-size: 14px;
    line-height: 20px;
  }
`;

export const OrganizationDetailCover = styled.div`
  position: relative;
  width: 100%;
  height: 240px;

  img {
    border-radius: 16px;
  }
`;

export const OrganizationDetailInfo = styled.div`
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin: -120px 96px 0 96px;
`;

export const OrganizationHead = styled.div`
  display: flex;
  gap: 34px;
  align-items: flex-end;

  ${device.down.md`
    background-color: #ffffff;
  `}
`;

export const OrganizationLogo = styled.div`
  position: relative;
  flex: none;
  width: 160px;
  height: 160px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0px 1px 8px 0px #00000014;
  border: 1px solid #ecedef;
  img {
    padding: 8px;
  }
`;

export const OrganizationDetailName = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 5px;

  .name {
    font-family: Arial;
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
  }

  .location-wrapper {
    display: flex;
    gap: 24px;

    .value {
      display: flex;
      gap: 4px;

      .content {
        font-family: Arial;
        font-size: 15px;
        line-height: 22.5px;
        color: #64646d;
      }
    }
  }
`;

export const OrganizationContent = styled.div`
  display: flex;
  gap: 20px;
  align-items: flex-start;
`;

export const OrganizationGeneralInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const General = styled.div`
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
  border-radius: 8px;
`;

export const GeneralTitle = styled.div`
  font-family: Arial;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #000000;
`;
