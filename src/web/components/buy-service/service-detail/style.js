import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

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
  position: relative;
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

  > p {
    font-size: 14px;
    line-height: 21px;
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
  width: calc(100% / 3 - 6px);

  &.active {
    border-color: #0b74e5;
    background-color: #ecf6fe;
  }

  ${device.down.md`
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

export const MoreOption = styled.div`
  > span {
    font-weight: 700;
    font-size: 13px;
    line-height: 19.5px;
  }
`;

export const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;

  .input {
    display: flex;
    align-items: center;
    gap: 16px;

    input {
      width: 64px;
      height: 31px;
      padding: 4px 8px;
      border: solid 1px #dadcdf;
      border-radius: 4px;

      font-size: 15px;
      font-weight: 400;
      line-height: 23px;
      text-align: center;
    }
  }

  .result {
    display: flex;
    flex-direction: column;

    .total {
      font-size: 16px;
      font-weight: 400;
      line-height: 22px;
      color: #000;
    }

    .price {
      font-size: 10px;
      font-weight: 400;
      line-height: 15px;
    }
  }
`;

const StyledButton = styled.button`
  width: 28px;
  height: 28px;
  border-radius: 40px;
  border: solid 1px var(--default);
  background-color: #dcf4fd;

  &:disabled {
    border-color: #b4cffe;
    cursor: not-allowed;
  }
`;

export const DecreaseButton = styled(StyledButton)`
  background: url('/icons/minus.png') center no-repeat;

  &:disabled {
    background: url('/icons/minus-disabled.png') center no-repeat;
  }
`;

export const IncreaseButton = styled(StyledButton)`
  background: url('/icons/plus.png') center no-repeat;

  &:disabled {
    background: url('/icons/plus-disable.png') center no-repeat;
  }
`;

const priceItemActiveCss = css`
  background-color: #dcf4fd;
  border-color: var(--default);
`;

export const PriceItemWrapper = styled.div`
  width: calc(50% - 4px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px 8px 8px;
  border: 1px solid #b1b3b5;
  border-radius: 4px;
  cursor: pointer;

  ${props => props.active && priceItemActiveCss}

  .detail {
    display: flex;
    flex-direction: column;
    gap: 2px;

    .quantity {
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
      color: var(--default);
    }

    .discount-price {
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #222222;
    }

    .price {
      font-size: 10px;
      font-style: italic;
      font-weight: 400;
      line-height: 12px;
      color: #000000;
      text-decoration: line-through;
    }
  }

  .discount {
    padding: 2px 4px;
    border-radius: 4px;
    background-color: #bf1d28;

    font-size: 10px;
    font-weight: 700;
    line-height: 12px;
    color: #fff;
  }
`;
