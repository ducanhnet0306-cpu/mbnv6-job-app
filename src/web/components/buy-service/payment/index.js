import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { Fragment } from 'react';
import { numberWithDots, toVND } from '@/utils/common';
import Image from 'next/image';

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
    <Button variant={'solidGreen'} onClick={onPayment} spinner={loading}>
      Thanh toán ngay
    </Button>
  );

  const getService = service_id =>
    services.find(s => s.service_id === service_id);

  const discountWithoutCoupon = cart.discount_amount - cart.coupon_amount;
  const body = (
    <div className="flex flex-col py-6">
      <div className="flex flex-col gap-3 px-4 mb-6 cursor-default">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold leading-[21px]">
            Tên dịch vụ
          </span>
          <span className="text-[14px] font-semibold leading-[21px]">
            Thành tiền
          </span>
        </div>
        {cart.items?.map(item => (
          <Fragment key={item.service_id}>
            <div className="bg-[#ecedef] w-full h-[1px]" />
            <div className="flex items-center justify-between">
              <span className="text-[14px] leading-[21px]">
                {getService(item.service_id)?.name}
              </span>
              <span className="text-[14px] leading-[21px]">
                {item.is_free ? 'Miễn phí' : toVND(item.amount_value)}
              </span>
            </div>
          </Fragment>
        ))}
      </div>

      <div className="bg-[#ecedef] w-full h-[8px]" />

      <div
        className="flex gap-3 items-center justify-between cursor-pointer p-4"
        onClick={onOpenPopupCoupon}
      >
        <div className="flex gap-1 items-center">
          <Image
            src="/icons/20/coupon-blue.svg"
            width={20}
            height={20}
            alt=""
          />
          <p className="text-[15px]">Mã khuyến mãi:</p>
        </div>
        <div className="flex gap-[2px] items-center">
          {cart?.coupon ? (
            <div className="flex items-center justify-center gap-1 px-2 py-[2px] rounded border border-[#084ab9]">
              <p className="text-[12px] text-[#084ab9] leading-[18px]">
                -{numberWithDots(cart?.coupon_amount)}
              </p>
            </div>
          ) : (
            <p className="text-[13px] text-[#084ab9]">Chọn</p>
          )}
          <Image
            src="/icons/16/arrow-right-black-bold.svg"
            width={16}
            height={16}
            alt=""
          />
        </div>
      </div>

      <div className="bg-[#ecedef] w-full h-[8px]" />

      <div className="flex flex-col gap-2 px-4 mt-6">
        <span className="text-[15px] font-semibold leading-[22.5px]">
          Chi tiết thanh toán
        </span>
        <div className="flex items-center justify-between">
          <span className="text-[14px] leading-[21px]">Tổng tiền dịch vụ</span>
          <span className="text-[14px] leading-[21px]">
            {toVND(cart.amount)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[14px] leading-[21px]">Chiết khấu</span>
          <span className="text-[14px] leading-[21px]">
            {discountWithoutCoupon > 0 && '-'}
            {toVND(discountWithoutCoupon)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[14px] leading-[21px]">Mã giảm giá</span>
          <span className="text-[14px] leading-[21px]">
            {cart.coupon_amount > 0 && '-'}
            {toVND(cart.coupon_amount)}
          </span>
        </div>
        <div className="bg-[#ecedef] w-full h-[1px]" />

        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold leading-[22.5px]">
            Tổng thanh toán
          </span>
          <span className="text-[15px] font-semibold leading-[22.5px]">
            {toVND(cart.total)}
          </span>
        </div>
      </div>
    </div>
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
