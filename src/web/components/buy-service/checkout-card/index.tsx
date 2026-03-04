import Image from 'next/image';
import { Button } from '@/components/common/form';
import { useAppContext } from '@/context';
import { bodyOverflow, numberWithDots, toVND } from '@/utils/common';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ADDON_SERVICE, DISPLAY_SERVICE, Resources } from '@/resources';
import CouponList from '@/components/common/coupon-list';
import PopupCoupon from '../common/popup-coupon';
import {
  Cart,
  Classified,
  Coupon,
  ServiceItem
} from '@/components/client/buy-service/type';
import queryString from 'query-string';

interface CheckoutCardProps {
  onOpenPayment: () => void;
  onChangeCoupon: (coupon: Coupon | null) => void;
  onRemoveFromCart: (item: ServiceItem) => void;
  cart: Cart;
  loading?: boolean;
  classified: Classified;
  coupons: Coupon[];
}

const CheckoutCard: React.FC<CheckoutCardProps> = ({
  onOpenPayment,
  onChangeCoupon,
  cart,
  loading,
  onRemoveFromCart,
  classified,
  coupons
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const router = useRouter();

  const [openCart, setOpenCart] = useState<boolean>(false);
  const [openCoupons, setOpenCoupons] = useState<boolean>(false);
  const [openCouponsMobile, setOpenCouponsMobile] = useState<boolean>(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(
    cart?.coupon ?? null
  );
  const hash = queryString.parse(location.hash, { parseNumbers: true });

  const OPEN_BACKDROP = openCart || openCoupons;

  useEffect(() => {
    bodyOverflow(OPEN_BACKDROP);
    return () => bodyOverflow(false);
  }, [OPEN_BACKDROP]);

  useEffect(() => {
    setSelectedCoupon(cart?.coupon ?? null);
  }, [cart.coupon]);

  const isShowDelete = (service: ServiceItem): boolean => {
    if (DISPLAY_SERVICE.includes(service.service_id) && !classified.is_expired)
      return true;
    if (ADDON_SERVICE.includes(service.service_id)) return true;
    return false;
  };

  const getActiveCheckbox = (c: Coupon): string =>
    c?.id === selectedCoupon?.id
      ? '/icons/form/tick-green.svg'
      : '/icons/form/radio-uncheck.svg';

  const onApplyCoupon = () => {
    onChangeCoupon(selectedCoupon);
    setOpenCoupons(false);
  };

  const onSelectCoupon = (item: Coupon) => {
    if (selectedCoupon?.id === item.id) {
      setSelectedCoupon(null);
    } else if (!item.is_disabled) {
      setSelectedCoupon(item);
    }
  };

  const onChangeCouponMobile = (coupon: Coupon | null) => {
    onChangeCoupon(coupon);
    setOpenCouponsMobile(false);
  };

  const showButtonBack = () => {
    const parsed = queryString.parse(location.hash, {
      parseNumbers: true,
      parseBooleans: true
    });

    return typeof window !== 'undefined' && parsed.show_progress_bar;
  };

  return (
    <>
      {OPEN_BACKDROP && (
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.30)] z-40"
          onClick={() => {
            setOpenCart(false);
            setOpenCoupons(false);
          }}
        />
      )}

      <div className="fixed z-50 bottom-0 bg-white w-[calc(100%-var(--missing-scrollbar-width,0px))] shadow-[0px_1px_4px_0px_#00000029] xs:border xs:border-solid xs:border-[#EBEBF0]">
        <div className="flex flex-col gap-4 w-full mx-auto px-3 pt-3 pb-4 lg:max-w-[1080px] lg:p-4 relative">
          <div className="flex gap-4 items-center justify-between">
            <div
              className="flex items-center cursor-pointer select-none"
              onClick={() => {
                setOpenCart(true);
                setOpenCoupons(false);
              }}
            >
              <p className="text-[13px] lg:text-[15px]">
                Dịch vụ đã chọn &#40;{cart.items.length}&#41;
              </p>
              <Image
                src="/icons/16/arrow-down.svg"
                width={20}
                height={20}
                alt=""
                className="rotate-180"
              />
            </div>
            <div
              className="flex gap-3 items-center cursor-pointer select-none"
              onClick={() => {
                if (isMobile) {
                  setOpenCouponsMobile(true);
                } else {
                  setOpenCoupons(true);
                }
                setOpenCart(false);
              }}
            >
              <div className="flex gap-1 items-center">
                <Image
                  src="/icons/20/coupon-blue.svg"
                  width={20}
                  height={20}
                  alt=""
                />
                <p className="text-[13px] lg:text-[15px]">Mã khuyến mãi:</p>
              </div>
              <div className="flex gap-[2px] items-center">
                {cart?.coupon ? (
                  <div className="flex items-center justify-center gap-1 px-2 py-[2px] rounded border border-solid border-[#084ab9]">
                    <p className="text-[12px] text-[#084ab9] leading-[18px]">
                      -{numberWithDots(cart.coupon_amount)}
                    </p>

                    <Image
                      src="/icons/16/x-circle-blue.svg"
                      width={16}
                      height={16}
                      alt=""
                      onClick={e => {
                        e.preventDefault();
                        e.stopPropagation();
                        onChangeCoupon(null);
                      }}
                    />
                  </div>
                ) : (
                  <p className="text-[13px] text-[#084ab9]">Chọn</p>
                )}

                <Image
                  src="/icons/16/arrow-right-black-bold.svg"
                  width={16}
                  height={16}
                  alt=""
                  className="-rotate-90"
                />
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-[#8F8F8F] hidden lg:block" />

          <div className="lg:hidden xs:flex gap-2 items-center justify-between">
            <p className="text-[14px] leading-[21px] text-[rgba(0,0,0,0.80)]">
              Tổng thanh toán:
            </p>
            <p className="text-[20px] leading-[30px] text-[#000] font-semibold">
              {toVND(cart.total_amount)}
            </p>
          </div>

          <div className="flex gap-2 lg:gap-4 items-center lg:justify-between">
            {showButtonBack() ? (
              <Button
                variant="outlineGreen"
                style={{ width: isMobile ? '100%' : '160px' }}
                onClick={() =>
                  router.replace(
                    `${Resources.pages.postingFlow}#id=${hash.id}&is_flow_create=true&show_progress_bar=true`
                  )
                }
              >
                Quay lại
              </Button>
            ) : (
              <div className="w-full lg:w-[160px]"></div>
            )}

            <div className="flex gap-4 items-center">
              <div className="lg:flex gap-2 items-center hidden">
                <p className="text-[20px] leading-[30px] text-[rgba(0,0,0,0.80)]">
                  Tổng thanh toán:
                </p>
                <p className="text-[20px] leading-[30px] text-[#000] font-semibold">
                  {toVND(cart.total_amount)}
                </p>
              </div>
              <Button
                variant="solidGreen"
                onClick={onOpenPayment}
                style={{ width: isMobile ? '100%' : '160px' }}
                spinner={loading}
                className="hidden lg:block"
              >
                Thanh toán
              </Button>
            </div>
            <Button
              variant="solidGreen"
              onClick={onOpenPayment}
              style={{ width: isMobile ? '100%' : '160px' }}
              spinner={loading}
              className="lg:hidden md:block"
            >
              Thanh toán
            </Button>
          </div>

          {openCart && (
            <div className="absolute z-50 bg-white bottom-[153px] lg:bottom-[140px] left-0 rounded-ss-lg rounded-se-lg lg:rounded-2xl flex flex-col gap-4 w-full xs:h-[calc(100vh-280px)] lg:h-auto lg:min-h-[200px] lg:w-[360px]">
              <div className="flex gap-2 items-center justify-between border-b border-solid border-[#ECEDEF] lg:border-b-0 p-3 lg:pb-0">
                <div className="w-7 h-7 block lg:hidden"></div>
                <p className="text-[18px] lg:text-[14px] flex gap-1 font-semibold">
                  Dịch vụ đã chọn
                  <span className="hidden lg:block">
                    &#40;{cart.items.length}&#41;
                  </span>
                </p>
                <Image
                  src={'/icons/24/x-button.svg'}
                  alt=""
                  width={28}
                  height={28}
                  className="cursor-pointer"
                  onClick={() => setOpenCart(false)}
                />
              </div>

              <div className="w-full overflow-hidden select-none px-4 lg:pb-4">
                <div className="grid grid-cols-12 bg-[#F4F3F6] p-2 text-[12px] text-[#000] rounded-ss-lg rounded-se-lg">
                  <div className="col-span-6">Tên dịch vụ</div>
                  <div className="col-span-5 text-right">Thành tiền</div>
                  <div className="col-span-1" />
                </div>

                {cart?.items.length > 0 ? (
                  cart?.items?.map((item, index) => {
                    return (
                      <div
                        key={item.service_id}
                        className={`grid grid-cols-12 p-2 items-center text-[12px] text-[#000] ${
                          index !== cart?.items.length - 1
                            ? 'border-t border-solid border-gray-100'
                            : ''
                        }`}
                      >
                        <div className={`col-span-6`}>{item.name}</div>
                        <div className="col-span-5 text-right">
                          {toVND(item.amount_value)}
                        </div>

                        {isShowDelete(item) && (
                          <button
                            className="col-span-1 flex justify-end"
                            onClick={() => onRemoveFromCart(item)}
                          >
                            <Image
                              src={'/icons/10/trash.svg'}
                              width={10}
                              height={10}
                              alt=""
                            />
                          </button>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="flex flex-col gap-2 items-center justify-center mt-1 h-[250px] lg:h-auto">
                    <Image
                      src={'/images/empty/empty-box-large.png'}
                      width={88}
                      height={88}
                      alt=""
                      className="w-[88px] h-[88px] lg:w-[48px] lg:h-[48px]"
                    />
                    <p className="text-[13px] text-[#B1B3B5] leading-[19.5px] text-center">
                      Bạn chưa chọn dịch vụ nào.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {openCoupons && (
            <div className="absolute z-50 bg-white bottom-[153px] lg:bottom-[140px] right-0 rounded-ss-lg rounded-se-lg lg:rounded-2xl flex flex-col gap-2 w-full xs:h-[calc(100vh-277px)] lg:max-h-[500px] lg:w-[360px] overflow-hidden pb-4">
              <div className="flex gap-2 items-center justify-between border-b border-solid border-[#ECEDEF] lg:border-b-0 p-3 lg:pb-0">
                <div className="w-7 h-7 block lg:hidden"></div>
                <p className="text-[18px] lg:text-[14px] font-semibold flex gap-1">
                  Mã khuyến mãi
                  <span className="hidden lg:block">
                    &#40;{coupons.length}&#41;
                  </span>
                </p>
                <Image
                  src={'/icons/24/x-button.svg'}
                  alt=""
                  width={28}
                  height={28}
                  className="cursor-pointer"
                  onClick={() => setOpenCoupons(false)}
                />
              </div>

              <p className="text-[13px] font-semibold block lg:hidden px-4 pt-2">
                Mã khuyến mãi &#40;{coupons.length}&#41;
              </p>

              <div className="mb-scroll-y h-[calc(500px-88px)] pt-[2px]">
                <CouponList
                  coupons={coupons}
                  onSelect={onSelectCoupon}
                  getActive={getActiveCheckbox}
                  style={{ padding: '16px', paddingTop: 0 }}
                  loading={false}
                />
              </div>

              {coupons?.length > 0 && (
                <div className="flex items-center justify-center">
                  <Button
                    variant="solidGreen"
                    onClick={onApplyCoupon}
                    style={{ width: '328px', height: '40px' }}
                    disabled={Object.keys(selectedCoupon || {}).length <= 0}
                  >
                    Áp dụng
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {openCouponsMobile && (
          <PopupCoupon
            coupons={coupons}
            onChange={onChangeCouponMobile}
            onClose={() => setOpenCouponsMobile(false)}
            selectedCoupon={selectedCoupon}
          />
        )}
      </div>
    </>
  );
};

export default CheckoutCard;
