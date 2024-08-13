import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { Fragment, memo } from 'react';
import {
  ArrowLeft,
  CartPaymentWrapper,
  CouponIcon,
  CouponTitle,
  CouponWrapper,
  PaymentDetailWrapper,
  PaymentWrapper,
  SelectCoupon,
  SelectCouponWrapper
} from '../style';
import { LineHR } from '@/components/common';
import { LineGrey } from '@/components/common/jobseeker/style';
import Image from 'next/image';
import { numberWithDots } from '@/utils/common';

const Payment = ({
  onPayment,
  cartItems,
  onClose,
  onOpenPopupCoupon,
  selectedCoupon
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const footer = (
    <Button variant={ButtonVariant.solidGreen} onClick={onPayment}>
      Thanh toán ngay
    </Button>
  );

  const body = (
    <PaymentWrapper>
      <CartPaymentWrapper>
        <div className="title">
          <span>Tên dịch vụ</span>
          <span>Số lượng</span>
          <span>Thành tiền</span>
        </div>
        {cartItems.map(cart => (
          <Fragment key={cart.id}>
            <LineHR />
            <div className="content">
              <span>{cart.name}</span>
              <span>{cart.quantity}</span>
              <span>{numberWithDots(cart.price)}đ</span>
            </div>
          </Fragment>
        ))}
      </CartPaymentWrapper>

      <LineGrey height="8px" />
      <SelectCouponWrapper>
        <CouponTitle>
          <CouponIcon>
            <Image src="/icons/coupon.svg" fill alt="" />
          </CouponIcon>
          <span>Mã giảm giá</span>
        </CouponTitle>

        {/** Xử lý thêm trường hợp đã chọn coupon */}
        {Object.keys(selectedCoupon).length > 0 ? (
          <CouponWrapper onClick={onOpenPopupCoupon}>
            <Image src="/icons/voucher.svg" fill alt="" />
            <span className="coupon">{selectedCoupon.code}</span>
          </CouponWrapper>
        ) : (
          <SelectCoupon onClick={onOpenPopupCoupon}>
            <span className="circle"></span>
            <span className="title">Chọn mã khuyễn mãi</span>
            <ArrowLeft>
              <Image src="/icons/chevron-right-grey.svg" fill alt="" />
            </ArrowLeft>
          </SelectCoupon>
        )}
      </SelectCouponWrapper>
      <LineGrey height="8px" />

      <PaymentDetailWrapper>
        <span>Chi tiết thanh toán</span>
        <div className="content">
          <span>Tổng tiền dịch vụ</span>
          <span>{numberWithDots(240000)}đ</span>
        </div>
        <div className="content">
          <span>Khuyến mãi</span>
          <span>-{numberWithDots(20000)}đ</span>
        </div>
        <div className="content">
          <span>Chiết khấu</span>
          <span>-{numberWithDots(20000)}đ</span>
        </div>
        <div className="content">
          <span>Mã giảm giá</span>
          <span>-{numberWithDots(20000)}đ</span>
        </div>
        <LineHR />

        <div className="total">
          <span>Tổng thanh toán</span>
          <span>{numberWithDots(200000)}đ</span>
        </div>
      </PaymentDetailWrapper>
    </PaymentWrapper>
  );

  return (
    <Popup
      open
      scrollBody
      onClose={onClose}
      closeWhenClickOutside={false}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      width="480px"
      height={!isMobile && '640px'}
      headerConfig={{ title: 'Thanh toán' }}
      footer={footer}
      body={body}
    />
  );
};

Payment.defaultProps = {
  cartItems: [
    { id: 1, name: 'Tin TopAds', quantity: '7 ngày', price: 180000 },
    { id: 2, name: 'Tin Tuyển gấp', quantity: '7 ngày', price: 200000 }
  ],
  selectedCoupon: {},
  onPayment: () => void 0,
  onClose: () => void 0,
  onOpenPopupCoupon: () => void 0
};

export default memo(Payment);
