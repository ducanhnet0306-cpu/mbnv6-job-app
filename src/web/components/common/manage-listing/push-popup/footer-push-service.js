import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { manageServices, userServices } from '@/services';
import { useState } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { Button, ButtonVariant } from '../../form';
import { numberWithDots } from '@/utils/common';
import { userAction } from '@/context/actions/user-action';
import Image from 'next/image';
import { gaPurchase } from '@/utils/ga-checkout';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const FooterWrapper = styled(FlexColumn)`
  background-color: #fff;
  width: 100%;
`;

const CouponZone = styled(FlexRow)`
  gap: 12px;
  align-items: center;
  justify-content: flex-end;
  padding: 18px 24px 18px;
  cursor: pointer;
  user-select: none;
`;

const ZoneTitle = styled(FlexRow)`
  gap: 4px;
  align-items: center;

  > span {
    font-size: 15px;
    line-height: 22px;
  }
`;

const ZoneClick = styled(FlexRow)`
  align-items: center;
  > span {
    color: #084ab9;
    font-size: 13px;
    line-height: 20px;
  }
`;

const SelectCouponWrapper = styled(FlexRow)`
  gap: 4px;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid #084ab9;
`;

const CouponDiscount = styled.p`
  color: #084ab9;
  font-size: 12px;
  line-height: 18px;
`;

const BuyZone = styled(FlexRow)`
  justify-content: space-between;
  padding: 12px 24px 24px;
  border-top: 1px solid #ebebf0;
`;

const PriceWrapper = styled(FlexRow)`
  gap: 28px;
  align-items: center;

  .total,
  .price {
    font-size: 14px;
    line-height: 21px;
  }

  .price {
    font-weight: 600;
  }
`;

const PUSH_NOW = 'UPJOB_NOW';
const PUSH_TIME = 'UPJOB_OPTIONS';
const PUSH_GOLDEN_HOUR = 'UPJOB_GOLDEN';
const PUSH_GOLDEN_HOUR_ID = 8004;

const FooterPushService = ({
  data = {},
  setData,
  selectedService,
  selectedCoupon,
  setSelectedCoupon,
  setOpenCoupon,
  dataCalcService = {},
  setDataCalcService,
  upTimes,
  classified,
  categoryConfig,
  updateDataTracking,
  onClose,
  setIsBuySucceed,
  setIsNotEnoughMoney,
  setDataPayment,
  setShowTooltipError,
  setShowTooltipErrorTimer,
  resetInfoService,
  calcService,
  quantity,
  setQuantity,
  fetchAfterAction
}) => {
  const [loading, setLoading] = useState(false);

  const {
    state: {
      common: { isMobile },
      user: { self }
    },
    dispatch
  } = useAppContext();

  const gaBeginCheckout = (quantity, service) => {
    const discount = service.discount_amount;
    const amount = service.total_amount;

    const items = [
      {
        item_id: Constant.upService.id,
        item_name: Constant.upService.name,
        item_category: categoryConfig[classified.category_id]?.name,
        item_category2: categoryConfig[classified.subcategory_id]?.name,
        price: amount,
        quantity: quantity,
        discount: discount ?? 0
      }
    ];

    gaPurchase(
      'begin_checkout',
      categoryConfig,
      self,
      { amount: amount },
      classified,
      items,
      selectedCoupon.coupon_code
    );
  };

  const gaTrackingPurchase = (payment, service) => {
    const discount = service.discount_amount;

    const itemsTracking = [
      {
        item_id: Constant.upService.id,
        item_name: Constant.upService.name,
        item_category: categoryConfig[classified.category_id]?.name,
        item_category2: categoryConfig[classified.subcategory_id]?.name,
        price: service.total_amount,
        quantity: payment.quantity,
        discount: discount ?? 0
      }
    ];

    gaPurchase(
      'purchase',
      categoryConfig,
      self,
      payment,
      classified,
      itemsTracking,
      selectedCoupon.coupon_code
    );
  };

  const getServiceCart = (service, dataCalc) => {
    let serviceCart = [];

    if (service?.service_code == PUSH_NOW) {
      if (service?.is_golden) {
        serviceCart = [
          {
            service_id: PUSH_GOLDEN_HOUR_ID,
            quantity: dataCalc?.quantity
          }
        ];
      } else {
        serviceCart = [
          {
            service_id: service?.service_id,
            quantity: dataCalc?.quantity
          }
        ];
      }
    }

    if (service?.service_code == PUSH_GOLDEN_HOUR) {
      serviceCart = [
        {
          service_id: service?.service_id,
          quantity: dataCalc?.quantity
        }
      ];
    }

    if (service?.service_code == PUSH_TIME) {
      if (dataCalc?.normal_quantity) {
        serviceCart.push({
          service_id: service?.service_id,
          quantity: dataCalc?.normal_quantity
        });
      }

      if (dataCalc?.golden_quantity) {
        serviceCart.push({
          service_id: PUSH_GOLDEN_HOUR_ID,
          quantity: dataCalc?.golden_quantity
        });
      }
    }

    return serviceCart;
  };

  const onCheckBuyService = () => {
    if (upTimes?.length > 0 || dataCalcService?.up_times?.length > 0) {
      onBuy();
    } else {
      toast.error('Vui lòng chọn khung giờ trước khi thanh toán.');
    }
  };

  const onBuy = async () => {
    setLoading(true);
    const totalAmount =
      dataCalcService?.total_amount -
      geCouponAmount(dataCalcService?.total_amount, selectedCoupon);

    let params = {
      up_days: dataCalcService?.up_days,
      up_times:
        selectedService?.service_code == PUSH_NOW
          ? dataCalcService?.up_times
          : upTimes,
      service_id: selectedService?.service_id,
      amount: totalAmount > 0 ? totalAmount : 0,
      classified_id: classified?.id,
      description: classified?.title,
      invoice_type_id: selectedService?.invoice_type,
      coupon_code: selectedCoupon?.code || '',
      quantity: dataCalcService?.quantity,
      service_cart: getServiceCart(selectedService, dataCalcService)
    };

    gaBeginCheckout(params.quantity, dataCalcService);

    // Xử lý case treo màn đến khi tin đăng hết hạn dịch vụ xong mới thanh toán
    const respUpSetting = await manageServices.getJobUpSetting({
      id: classified?.id
    });

    if (respUpSetting.success) {
      // Nếu có message -> Tin đăng hết hạn
      // Không có message -> Tiến hành thanh toán
      if (respUpSetting?.data?.message) {
        setData(respUpSetting.data);
        toast.error(respUpSetting?.data?.message);
        if (fetchAfterAction) {
          fetchAfterAction();
        }
        onClose();
        return;
      }

      onCheckService(respUpSetting?.data, respUpSetting?.data?.options, params);
    }
    setLoading(false);
  };

  // Xử lý thanh toán Đẩy tin
  const onPayment = async params => {
    const resp = await manageServices.buyService(params);
    if (resp.success) {
      gaTrackingPurchase(resp.data, dataCalcService);

      // Load lại self và account
      const self = await userServices.getSelf();
      if (self.success) {
        dispatch({ type: userAction.LOGIN, payload: { self: self.data } });
      }

      const account = await userServices.getAccount();
      if (account.success) {
        dispatch({
          type: userAction.SET_ACCOUNT,
          payload: { account: account.data }
        });
      }

      updateDataTracking(classified?.id);
      setIsBuySucceed(true);
      onClose();
    } else {
      if (resp.error.code == 'account_balance_is_not_enough') {
        setDataPayment({ amount: totalAmount });
        setIsNotEnoughMoney(true);
        return;
      }

      if (resp.error.code == 'service_end_is_invalid') {
        onClose();
        return;
      }

      toast.error(resp.error.message);
    }
  };

  /**
   * Check lại dịch vụ tin đăng trước khi thanh toán
   * @param {*} data thông tin dịch vụ của tin đăng
   * @param {*} options danh sách các dịch vụ đăng tin của tin đăng
   * @param {*} params của api thanh toán
   */
  const onCheckService = async (data, options, params) => {
    const findService = options.find(
      o => o.service_code === selectedService.service_code
    );

    // Nếu ngày hết hạn < 1 ngày
    if (findService && findService?.error_message) {
      setData(data);
      setShowTooltipError(true);
      resetInfoService();
      return;
    }

    // Nếu Đẩy tin ngay đã qua khung giờ vàng hoặc bắt đầu vô khung giờ vàng
    if (findService?.is_golden !== selectedService?.is_golden) {
      setShowTooltipError(true);
      return;
    }

    // Nếu khung giờ có sự thay đổi -> Tính toán lại khung giờ
    if (selectedService.service_code !== PUSH_NOW) {
      const calcCurrent = calcService(
        upTimes,
        quantity,
        data.service_end,
        selectedService,
        selectedService.service_code === PUSH_GOLDEN_HOUR
      );

      if (Object.keys(calcCurrent || {}).length > 0) {
        if (calcCurrent.up_days !== dataCalcService.up_days) {
          setShowTooltipErrorTimer(true);
          setDataCalcService(calcCurrent);
          setData(data);
          setQuantity(findService.max_up_days);
          return;
        }
      }
    }

    onPayment(params);
  };

  const geCouponAmount = (total, coupon) => {
    if (!coupon || total <= 0) {
      return 0;
    }

    let discount = coupon?.amount || 0;
    if (coupon?.is_percent) {
      const limit = coupon?.limit_max_amount || 0;
      discount = (total * discount) / 100;
      if (limit > 0 && discount > limit) {
        discount = limit;
      }
    }
    return Math.round(discount);
  };

  const totalAmount =
    dataCalcService?.total_amount -
    geCouponAmount(dataCalcService?.total_amount, selectedCoupon);

  if (data.message) {
    return <></>;
  }

  if (Object.keys(data || {}).length > 0) {
    return (
      <FooterWrapper>
        <CouponZone>
          <div
            style={{
              width: 'fit-content',
              height: '24px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center'
            }}
            onClick={() => {
              if (!data.message) {
                setOpenCoupon(true);
              }
            }}
          >
            <ZoneTitle>
              <img
                src="/icons/20/coupon-blue.svg"
                width={20}
                height={20}
                alt=""
              />
              <span>Mã khuyến mãi:</span>
            </ZoneTitle>
            <ZoneClick>
              {Object.keys(selectedCoupon || {}).length > 0 ? (
                <SelectCouponWrapper>
                  <CouponDiscount>
                    -
                    {numberWithDots(
                      geCouponAmount(
                        dataCalcService?.total_amount,
                        selectedCoupon
                      )
                    )}
                    đ
                  </CouponDiscount>
                  <Image
                    src="/icons/16/x-circle-blue.svg"
                    width={16}
                    height={16}
                    alt=""
                    onClick={e => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedCoupon({});
                    }}
                  />
                </SelectCouponWrapper>
              ) : (
                <span>Chọn</span>
              )}

              <img
                src="/icons/16/arrow-right-black-bold.svg"
                width={16}
                height={16}
                alt=""
              />
            </ZoneClick>
          </div>
        </CouponZone>

        <BuyZone>
          <PriceWrapper>
            <span className="total">Tổng cộng: </span>
            <span className="price">
              {Object.keys(dataCalcService || {}).length > 0 && totalAmount > 0
                ? `${numberWithDots(totalAmount)}đ`
                : '0đ'}
            </span>
          </PriceWrapper>

          <Button
            variant={ButtonVariant.solidBlue}
            disabled={data.message || loading}
            style={{ width: isMobile ? '115px' : '220px' }}
            onClick={onCheckBuyService}
          >
            Thanh toán
          </Button>
        </BuyZone>
      </FooterWrapper>
    );
  }
};

export default FooterPushService;
