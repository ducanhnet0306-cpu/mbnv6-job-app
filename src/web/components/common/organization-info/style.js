import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const OrganizationWrapper = styled.div`
  border-radius: 8px;
  background-color: #ffffff;

  ${device.down.md`
    margin: 12px 12px 0 12px;
    border: 1px solid #DADCDF;
    background: #FFFFFF;
  `}
`;

export const OrganizationCover = styled.div`
  position: relative;
  height: 100px;
  img {
    border-top-right-radius: 8px;
    border-top-left-radius: 8px;
    width: 100%;
    height: 100%;
  }
`;

export const OrganizationInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: -40px;
  padding: 0 16px 24px 16px;

  ${device.down.md`
    padding: 0 12px 24px 12px;
  `}
`;

export const OrganizationLogo = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  box-shadow: 0px 1px 8px 0px #00000014;
  border-radius: 8px;
  background-color: #ffffff;

  img {
    border-radius: 8px;
    padding: 8px;
    width: 100%;
    height: 100%;
  }
`;

export const OrganizationName = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;

  .name {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
    color: #38383d;
    text-align: center;
  }

  .link {
    display: flex;
    gap: 4px;
    align-items: center;
    cursor: pointer;

    > span {
      font-size: 14px;
      line-height: 21px;
      color: var(--default);
    }
  }
`;

export const OrganizationInfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;

  .info {
    display: flex;
    justify-content: space-between;
    gap: 36px;

    .info-name {
      font-size: 14px;
      line-height: 21px;
      color: #808089;
      width: 86px;
      white-space: nowrap;
    }

    .info-value {
      font-size: 16px;
      line-height: 24px;
      color: #000000;
    }

    .ellipsis {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .area {
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
`;
