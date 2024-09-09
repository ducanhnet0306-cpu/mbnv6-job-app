import styled from 'styled-components';
import { Divider } from './style';
import { toVND } from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { SelectCoupon } from '../common/select-coupon';

const CheckoutWrapper = styled.div`
  box-shadow: 0px 1px 8px 0px #0000001f;
  width: 100%;
`;

const PaymentInfo = styled.div`
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .title {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
    color: #000;
  }

  .amount {
    display: flex;
    gap: 4px;
    align-items: baseline;

    .total-amount {
      font-size: 20px;
      font-weight: 700;
      line-height: 30px;
      color: #000;
    }

    .origin-amount {
      text-decoration: line-through;
      font-size: 12px;
      font-weight: 400;
      line-height: 18px;
      color: #808089;
    }

    > button {
      width: 113px;
      font-size: 15px;
      line-height: 23px;
      font-weight: 700;
    }
  }
`;

export const CheckoutRegion = ({
  cart,
  hasCoupon,
  onOpenCoupon,
  onOpenPayment,
  disabledPayment
}) => {
  const onCheckOpenCoupon = () => {
    if (cart.items.length > 0 && onOpenCoupon) {
      onOpenCoupon();
    }
  };

  const onCheckOpenPayment = () => {
    if (cart.items.length > 0 && onOpenPayment) {
      onOpenPayment();
    }
  };

  const { coupon } = cart;
  const amountWithoutCoupon = cart.total + cart.coupon_amount;

  return (
    <CheckoutWrapper>
      <SelectCoupon
        coupon={coupon}
        hasCoupon={hasCoupon}
        onOpenCoupon={onCheckOpenCoupon}
      />

      <Divider />

      <PaymentInfo>
        <div>
          <div className="title">Tổng thanh toán</div>
          <div className="amount">
            <div className="total-amount">{toVND(cart.total)}</div>
            {amountWithoutCoupon > 0 && amountWithoutCoupon !== cart.total && (
              <div className="origin-amount">{toVND(amountWithoutCoupon)}</div>
            )}
          </div>
        </div>
        <Button
          style={{ width: '113px' }}
          variant={ButtonVariant.solidGreen}
          disabled={disabledPayment}
          onClick={onCheckOpenPayment}
        >
          Thanh toán
        </Button>
      </PaymentInfo>
    </CheckoutWrapper>
  );
};
