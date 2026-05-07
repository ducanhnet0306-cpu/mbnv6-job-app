import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { Fragment, useMemo, useState } from 'react';
import { numberWithDots, toVND } from '@/utils/common';
import Image from 'next/image';
import {
  Cart,
  Classified,
  ServiceItem
} from '@/components/client/buy-service/type';
import { DISPLAY_SERVICE } from '@/resources';
import { IconContent } from '@/components/common/button/icon/icon-content';
import dynamic from 'next/dynamic';

const PopupServiceHistory = dynamic(
  () =>
    import('@/components/common/manage-listing/list/style').then(
      m => m.PopupServiceHistory
    ),
  { ssr: false }
);

interface PaymentProps {
  onPayment?: (isOverrideService: boolean) => void;
  onClose?: () => void;
  onOpenPopupCoupon?: () => void;
  cart?: Cart;
  services: ServiceItem[];
  loading?: boolean;
  classified?: Classified;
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
    total_amount: 0,
    coupon: null
  },
  services,
  loading,
  classified
}: PaymentProps) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [isOverrideService, setIsOverrideService] = useState<boolean | null>(
    null
  );
  const [overrideError, setOverrideError] = useState(false);
  const [openServiceHistory, setOpenServiceHistory] = useState(false);

  const activeServices = (classified?.datas ?? [])
    .filter(item => DISPLAY_SERVICE.includes(item.service_id))
    .filter(item => item.quantity > 0);

  const servicesRunning = useMemo(() => {
    const currentServices = (classified?.datas ?? [])
      .filter(item => DISPLAY_SERVICE.includes(item.service_id))
      .filter(services => services.is_active);

    return currentServices;
  }, [classified]);

  const showOverrideOption = useMemo(() => {
    // Phải có service đang chạy
    if (servicesRunning.length === 0) return false;

    // Phải có service trong giỏ hàng
    const serviceDisplayInCart = cart.items.filter(item =>
      DISPLAY_SERVICE.includes(item.service_id)
    );

    if (serviceDisplayInCart.length === 0) return false;

    // Kiểm tra service được chọn có is_active = true không
    const selectedService = classified?.datas?.find(
      item => item.service_id === serviceDisplayInCart[0]?.service_id
    );

    // Nếu service được chọn có is_active = true thì không hiển thị
    if (selectedService?.is_active === true) {
      return false;
    }

    // Nếu service được chọn là service đang chạy thì không hiển thị
    if (
      serviceDisplayInCart[0]?.service_id === servicesRunning[0]?.service_id
    ) {
      return false;
    }

    return true;
  }, [cart.items, servicesRunning, classified]);

  const handlePayment = () => {
    if (
      servicesRunning.length > 0 &&
      isOverrideService === null &&
      showOverrideOption
    ) {
      setOverrideError(true);
      setTimeout(() => {
        document
          .getElementById('override-service-label')
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 0);
      return;
    }
    onPayment?.(isOverrideService as boolean);
  };

  const handleSelectOverride = (value: boolean) => {
    setIsOverrideService(value);
    setOverrideError(false);
  };

  const footer = (
    <Button variant={'solidGreen'} onClick={handlePayment} spinner={loading}>
      Thanh toán ngay
    </Button>
  );

  const getService = (service_id: number) =>
    services.find(s => s.service_id === service_id);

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
                {item.has_free ? '0đ' : `${item.display_amount}đ`}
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

      <div className="flex flex-col gap-2 px-4 my-6">
        <span className="text-[15px] font-semibold leading-[22.5px]">
          Chi tiết thanh toán
        </span>
        <Row label="Tổng tiền dịch vụ" value={toVND(cart.amount)} />
        <Row
          label="Chiết khấu"
          value={`${cart.discount_amount > 0 ? '-' : ''}${toVND(
            cart.discount_amount
          )}`}
        />
        <Row
          label="Mã giảm giá"
          value={`${cart.coupon_amount > 0 ? '-' : ''}${toVND(
            cart.coupon_amount
          )}`}
        />
        <div className="bg-[#ecedef] w-full h-[1px]" />
        <Row label="Tổng thanh toán" value={toVND(cart.total_amount)} bold />
      </div>

      {activeServices?.length > 0 && showOverrideOption && (
        <>
          <div className="bg-[#ecedef] w-full h-[8px]" />

          <div className="flex flex-col gap-4 px-4 py-6 pb-0">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[15px] leading-[22.5px] text-[#222]">
                  Tin đăng đang có:
                </span>
                {activeServices?.length > 1 && (
                  <div
                    className="flex items-center justify-center cursor-pointer"
                    onClick={() => setOpenServiceHistory(true)}
                  >
                    <span className="text-[14px] leading-[21px] text-[#084ab9]">
                      Xem tất cả
                    </span>
                    <IconContent
                      icon="/icons/24/arrow-right-blue.svg"
                      size={24}
                    />
                  </div>
                )}
              </div>
              <ul className="list-disc pl-5 text-[15px] leading-[22.5px] text-[#222]">
                <li>
                  Dịch vụ:{' '}
                  <span className="font-bold">{servicesRunning[0]?.name}</span>
                </li>
                <li>
                  Kết thúc:{' '}
                  <span className="font-bold">
                    {servicesRunning[0]?.expired_display}
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <p
                id="override-service-label"
                className="text-[15px] leading-[22.5px] text-[#222]"
              >
                Vui lòng chọn cách thức chạy dịch vụ mới{' '}
                <span className="text-[#b31312]">*</span>
              </p>
              <div className="flex flex-col gap-1">
                <div className="flex gap-12 max-lg:gap-2 max-lg:flex-col items-center max-lg:items-start flex-wrap">
                  <RadioOption
                    label="Chạy ngay lập tức (đè dịch vụ)"
                    active={isOverrideService === true}
                    error={overrideError}
                    onClick={() => handleSelectOverride(true)}
                  />
                  <RadioOption
                    label="Nối tiếp dịch vụ"
                    active={isOverrideService === false}
                    error={overrideError}
                    onClick={() => handleSelectOverride(false)}
                  />
                </div>
                <p className="text-[15px] italic  leading-[22.5px] text-[#717171]">
                  (Lưu ý dịch vụ cũ có thể mất nếu chạy đè dịch vụ mới)
                </p>
                {overrideError && (
                  <p className="text-[15px] leading-[22.5px] text-[#bf1d28] pt-1">
                    Vui lòng chọn cách thức chạy dịch vụ mới
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <>
      {openServiceHistory && (
        <PopupServiceHistory
          open={openServiceHistory}
          setOpen={setOpenServiceHistory}
          classified={classified}
        />
      )}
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
    </>
  );
};

export default Payment;

interface RowProps {
  label: string;
  value: string;
  bold?: boolean;
}

interface RadioOptionProps {
  label: string;
  active: boolean;
  error?: boolean;
  onClick: () => void;
}

const RadioOption = ({ label, active, error, onClick }: RadioOptionProps) => (
  <div className="flex cursor-pointer items-center gap-1 " onClick={onClick}>
    <div className="flex items-center justify-center w-6 h-6 p-[2px] ">
      <div
        className={`w-full h-full flex items-center justify-center rounded-full border border-solid ${
          active ? 'border-[#084ab9]' : 'border-[#dadcdf]'
        }`}
      >
        {active && (
          <span className="w-[14px] h-[14px] rounded-[50%] bg-[#084ab9]" />
        )}
      </div>
    </div>
    <span className="text-[14px] leading-[21px] text-[#27272a]">{label}</span>
  </div>
);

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
