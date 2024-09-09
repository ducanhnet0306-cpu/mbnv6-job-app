import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { Fragment } from 'react';
import { LineHR } from '@/components/common';
import { LineGrey } from '@/components/common/jobseeker/style';
import { toVND } from '@/utils/common';
import { SelectCoupon } from '../common/select-coupon';
import {
  CartPaymentWrapper,
  PaymentDetailWrapper,
  PaymentWrapper
} from './style';
import { Constant } from '@/resources';

const Payment = ({
  onPayment,
  onClose,
  onOpenPopupCoupon,
  cart,
  hasCoupon,
  services,
  loading
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const footer = (
    <Button
      variant={ButtonVariant.solidGreen}
      onClick={onPayment}
      spinner={loading}
    >
      Thanh toán ngay
    </Button>
  );

  const getService = service_id =>
    services.find(s => s.service_id === service_id);

  const discountWithoutCoupon = cart.discount_amount - cart.coupon_amount;

  const body = (
    <PaymentWrapper>
      <CartPaymentWrapper>
        <div className="title">
          <span>Tên dịch vụ</span>
          <span>Số lượng</span>
          <span>Thành tiền</span>
        </div>
        {cart.items?.map(item => (
          <Fragment key={item.service_id}>
            <LineHR />
            <div className="content">
              <span>{getService(item.service_id)?.name}</span>
              <span>
                {item.quantity}{' '}
                {item.service_id === Constant.serviceIds.buyCandidate
                  ? 'lượt'
                  : 'ngày'}
              </span>
              <span>
                {item.is_free
                  ? 'Miễn phí'
                  : toVND(item.amount - item.discount_amount)}
              </span>
            </div>
          </Fragment>
        ))}
      </CartPaymentWrapper>

      <LineGrey height="8px" />

      <SelectCoupon
        coupon={cart.coupon}
        hasCoupon={hasCoupon}
        onOpenCoupon={onOpenPopupCoupon}
      />

      <LineGrey height="8px" />

      <PaymentDetailWrapper>
        <span>Chi tiết thanh toán</span>
        <div className="content">
          <span>Tổng tiền dịch vụ</span>
          <span>{toVND(cart.amount)}</span>
        </div>
        <div className="content">
          <span>Chiết khấu</span>
          <span>
            {discountWithoutCoupon > 0 && '-'}
            {toVND(discountWithoutCoupon)}
          </span>
        </div>
        <div className="content">
          <span>Mã giảm giá</span>
          <span>
            {cart.coupon_amount > 0 && '-'}
            {toVND(cart.coupon_amount)}
          </span>
        </div>
        <LineHR />

        <div className="total">
          <span>Tổng thanh toán</span>
          <span>{toVND(cart.total)}</span>
        </div>
      </PaymentDetailWrapper>
    </PaymentWrapper>
  );

  return (
    <Popup
      open
      scrollBody
      onClose={onClose}
      closeWhenClickOutside
      type={isMobile ? PopupType.mobileFull : PopupType.center}
      width="480px"
      height={!isMobile ? '640px' : null}
      headerConfig={{ title: 'Thanh toán' }}
      footer={footer}
      body={body}
    />
  );
};

Payment.defaultProps = {
  cart: { items: [] },
  onPayment: () => void 0,
  onClose: () => void 0,
  onOpenCoupon: () => void 0
};

export default Payment;
