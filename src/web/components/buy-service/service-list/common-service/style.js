import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ServiceItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  .title {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
  }

  ${device.down.md`
    padding: 24px 12px 0 12px
  `}
`;

export const ServiceItemTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .title {
    font-family: Arial;
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
  }

  .sub-title {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;

    > a {
      color: var(--default);
      text-decoration: underline;
      text-underline-offset: 2px;
    }
  }
`;

export const ServiceItemContent = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 12px;

  background-color: #ffffff;
  border-radius: 4px;
  box-shadow: 0px 1px 8px 0px rgba(0, 0, 0, 0.12);

  .image {
    position: relative;
    margin: 0 auto;
    width: 314px;
    height: 200px;

    ${device.up.lg`
        width: 188px;
        height: 120px;
    `}
  }

  ${device.down.md`
    flex-direction: column;
    box-shadow: 0;
  `}
`;

export const ServiceItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1 0 0;

  .info {
    display: flex;
    flex-direction: column;
    gap: 4px;

    .info-title {
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
    }

    .info-content {
      color: #64646d;
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
    }
  }

  ${device.down.md`
    gap: 16px;
  `}
`;

export const ServiceItemAction = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const PriceWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: flex-end;
  > span {
    color: #808089;
    font-size: 13px;
    line-height: 20px;
    text-decoration: line-through;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }

  ${device.down.md`
      flex-direction: column;
      align-items: flex-start;
    `}
`;
