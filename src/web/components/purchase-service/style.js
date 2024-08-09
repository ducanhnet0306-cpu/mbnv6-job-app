import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PurchaseServiceContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
  padding: 0;
  margin-top: 48px;

  ${device.up.lg`
    max-width: 798px;
  `};
`;

export const PurchaseTitle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;

  > p {
    font-size: 14px;
    line-height: 21px;
  }
  > h1 {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
  }
`;

export const PurchasePaymentWrapper = styled.div`
  position: fixed;
  bottom: 0;
  background-color: #ffffff;
  width: 100%;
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

  > p {
    font-size: 15px;
    line-height: 22.5px;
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

export const UnitPrice = styled.div`
  color: #084ab9;
  font-size: 15px;
  font-weight: 700;
  line-height: 22px;

  > span {
    color: #084ab9;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
  }
`;
