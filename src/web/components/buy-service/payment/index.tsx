import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { Fragment } from 'react';
import { numberWithDots, toVND } from '@/utils/common';
import Image from 'next/image';

interface CartItem {
  service_id: number;
  amount_value: number;
  is_free?: boolean;
  display_amount: string;
}

interface Cart {
  items: CartItem[];
  amount: number;
  discount_amount: number;
  coupon_amount: number;
  total: number;
  coupon?: string | null;
}

interface Service {
  service_id: number;
  name: string;
}

interface PaymentProps {
  onPayment?: () => void;
  onClose?: () => void;
  onOpenPopupCoupon?: () => void;
  cart?: Cart;
  services: Service[];
  loading?: boolean;
}

const Payment = ({
  onPayment,
  onClose,
  onOpenPopupCoupon,
  cart = {
    items: [],
    amount: 0,
    discount_amount: 0,
    coupon_amount: 0,
    total: 0,
    coupon: null
  },
  services,
  loading
}: PaymentProps) => {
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

  const getService = (service_id: number) =>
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
                {item.is_free ? 'Miễn phí' : `${item.display_amount}đ`}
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
        <Row label="Tổng tiền dịch vụ" value={toVND(cart.amount)} />
        <Row
          label="Chiết khấu"
          value={`${discountWithoutCoupon > 0 ? '-' : ''}${toVND(
            discountWithoutCoupon
          )}`}
        />
        <Row
          label="Mã giảm giá"
          value={`${cart.coupon_amount > 0 ? '-' : ''}${toVND(
            cart.coupon_amount
          )}`}
        />
        <div className="bg-[#ecedef] w-full h-[1px]" />
        <Row label="Tổng thanh toán" value={toVND(cart.total)} bold />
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
      height={!isMobile ? '640px' : undefined}
      headerConfig={{ title: 'Thanh toán' }}
      footer={footer}
      body={body}
    />
  );
};

export default Payment;

interface RowProps {
  label: string;
  value: string;
  bold?: boolean;
}

const Row = ({ label, value, bold }: RowProps) => (
  <div className="flex items-center justify-between">
    <span
      className={`leading-[21px] ${
        bold ? 'text-[15px] font-semibold leading-[22.5px]' : 'text-[14px]'
      }`}
    >
      {label}
    </span>
    <span
      className={`leading-[21px] ${
        bold ? 'text-[15px] font-semibold leading-[22.5px]' : 'text-[14px]'
      }`}
    >
      {value}
    </span>
  </div>
);
