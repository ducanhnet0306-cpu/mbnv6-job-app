import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const PurchasePaymentWrapper = styled.div`
  position: fixed;
  bottom: 0;
  background-color: #ffffff;
  width: calc(100% - var(--missing-scrollbar-width, 0px));
  box-shadow: 0px 1px 4px 0px #00000029;
`;

export const PurchasePaymentContentWrapper = styled.div`
  margin: 0 auto;
  width: 100%;
  padding: 12px 12px 16px 12px;

  ${device.up.lg`
    max-width: 798px;
      padding: 12px 0;
  `};
`;

export const PurchasePaymentContent = styled.div`
  display: flex;
  justify-content: space-between;

  ${device.down.md`
    flex-direction: column;
    gap: 8px;
  `}
`;

export const PurchaseCart = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 8px;
  border-radius: 4px;
  border: 1px solid #dadcdf;
  width: 240px;
  cursor: pointer;

  ${device.down.md`
    padding: 10px 8px;
    width: 165px;
  `}
`;

export const CartWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  position: relative;

  > p {
    font-size: 15px;
    line-height: 22.5px;
  }

  .cart-icon {
    transform: scaleX(-1);
  }
`;

export const PurchasePayment = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  width: fit-content;
  align-items: center;

  ${device.down.md`
      justify-content: space-between;
      width: 100%;
  `}
`;

export const TotalPrice = styled.div`
  display: flex;
  flex-direction: column;
  width: fit-content;

  > p {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
  }

  > span {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
    white-space: nowrap;
  }
`;
