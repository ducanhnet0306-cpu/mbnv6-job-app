import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ServiceWrapper = styled.div`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.md`
    padding: 16px 12px;
  `}
`;

export const Banner = styled.div`
  display: flex;
  justify-content: center;

  > img {
    width: 448px;
    height: 286px;

    ${device.down.lg`
      width: 336px;
      height: 214px;
    `}
  }
`;

export const ServiceDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  > .name {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    text-align: left;
    color: #000;
  }

  > .description {
    font-size: 14px;
    line-height: 21px;
    text-align: left;
    color: var(--gray60);
  }
`;

export const PriceListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  > .label {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #000;
  }

  > .price-list {
    display: flex;
    flex-flow: row wrap;
    gap: 8px;
  }
`;

export const PriceItem = styled.div`
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  border: solid 1px #dadcdf;
  width: 144px;

  &.active {
    border-color: #0b74e5;
    background-color: #ecf6fe;
  }

  ${device.down.md`
    width: 106px;
    padding: 6px 8px;
  `}

  .info {
    display: flex;
    gap: 2px;
    align-items: center;

    > .quantity {
      white-space: nowrap;

      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
      color: #000;
    }

    > .discount {
      height: 20px;
      border-radius: 10px;
      padding: 0 4px;
      background-color: #d93843;

      font-size: 12px;
      font-weight: 700;
      line-height: 20px;
      color: #fff;

      ${device.down.md`
        height: 16px;
        font-size: 10px;
        line-height: 16px;
      `}
    }
  }

  .price {
    margin-top: 4px;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #000;
  }
`;
