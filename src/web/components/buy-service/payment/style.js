import styled from 'styled-components';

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

    :first-child,
    :last-child {
      width: 100px;
    }

    :last-child {
      text-align: right;
    }

    > span:nth-child(even) {
      width: 80px;

      margin-left: 50px;
    }
  }

  .content {
    display: flex;
    justify-content: space-between;
    > span {
      font-size: 14px;
      line-height: 21px;
    }

    :first-child,
    :last-child {
      width: 100px;
      white-space: nowrap;
    }

    :last-child {
      text-align: right;
    }

    > span:nth-child(even) {
      width: 80px;

      margin-left: 50px;
    }
  }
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

export const PaymentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px 0;
`;
