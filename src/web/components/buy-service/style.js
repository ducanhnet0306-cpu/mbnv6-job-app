import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PurchaseServiceContainer = styled.div`
  max-width: 798px;
  margin: 48px auto 120px;
  position: relative;
  padding: 0;

  ${device.down.md`
    width: 100%;
    margin-top: 0;
    margin-bottom: 160px;
  `}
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
    font-weight: 7v00;
    line-height: 42px;
  }
`;

export const PaymentSuccessContainer = styled.div`
  max-width: 572px;
  height: 640px;
  margin: 24px auto 120px;
  position: relative;
  padding: 0;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 32px;
  border-radius: 16px;

  ${device.down.md`
    width: 100%;
    height: 100dvh;
    margin: 0;
  `}
`;

export const PaymentSuccessWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: 320px;
`;

export const PaymentSuccessImage = styled.div`
  position: relative;
  width: 320px;
  height: 320px;

  ${device.down.md`
    width: 240px;
    height: 240px;
  `}
`;

export const PaymentSuccessContent = styled.div`
  > p {
    font-size: 15px;
    line-height: 22.5px;
    text-align: center;
  }
`;

export const ExitPageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 12px;

  > span {
    font-size: 14px;
    line-height: 21px;
    text-align: center;
  }
`;

export const ButtonAction = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
`;

export const PaymentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px 0;
`;

export const CartPaymentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 16px;
  margin-bottom: 24px;
  cursor: default;

  .title {
    display: flex;
    justify-content: space-between;
    > span {
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
    }

    :first-child {
      width: 100px;
    }

    > span:nth-child(even) {
      width: 80px;
    }
  }

  .content {
    display: flex;
    justify-content: space-between;
    > span {
      font-size: 14px;
      line-height: 21px;
    }

    :first-child {
      width: 100px;
    }

    > span:nth-child(even) {
      width: 100px;
    }
  }
`;

export const SelectCouponWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 16px;
`;

export const CouponTitle = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  cursor: default;

  > span {
    font-size: 14px;
    line-height: 21px;
  }
`;

export const CouponIcon = styled.div`
  position: relative;
  width: 24px;
  height: 24px;
`;

export const SelectCoupon = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  cursor: pointer;

  .circle {
    background-color: #bf1d28;
    border-radius: 50%;
    width: 8px;
    height: 8px;
  }

  .title {
    font-size: 15px;
    line-height: 22.5px;
    color: #b1b3b5;
  }
`;

export const ArrowLeft = styled.div`
  position: relative;
  width: 20px;
  height: 20px;
`;

export const PaymentDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 16px;
  margin-top: 24px;

  > span {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
  }

  .content {
    display: flex;
    justify-content: space-between;
    align-items: center;

    > span {
      font-size: 14px;
      line-height: 21px;
    }
  }

  .total {
    display: flex;
    justify-content: space-between;
    align-items: center;

    > span {
      font-size: 15px;
      font-weight: 700;
      line-height: 22.5px;
    }
  }
`;

export const CouponWrapper = styled.div`
  position: relative;
  width: 80px;
  height: 22px;
  cursor: pointer;

  .coupon {
    position: absolute;
    top: 3px;
    left: 19px;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #084ab9;
  }
`;
