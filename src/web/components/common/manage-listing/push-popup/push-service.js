import React, { useEffect, useState } from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import { schedules } from './schedules';
import styled from 'styled-components';
import Image from 'next/image';
import { manageServices, userServices } from '@/services';
import { ModalLoader } from '../../loader';
import { BodyCoupon, PushServiceItem } from './style';
import { Button, ButtonVariant } from '../../form';
import { numberWithDots, RankInfo } from '@/utils/common';
import { toast } from 'react-toastify';
import { Constant, Resources } from '@/resources';
import { userAction } from '@/context/actions/user-action';
import { device } from '@/styles/break-points';
import { NotEnoughMoney } from '.';
import queryString from 'query-string';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { useRouter } from 'next/router';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const BodyWrapper = styled(FlexColumn)`
  gap: 16px;
  padding: 24px;
  width: 100%;
  position: relative;

  ${device.down.lg`
    padding: 16px;
  `}
`;

const BannerWrapper = styled(FlexRow)`
  gap: 4px;
  align-items: flex-start;
  position: relative;
  background: url('/images/banner/banner-push.png') center center no-repeat;
  background-size: cover;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;

  .close-button {
    position: absolute;
    top: -10px;
    right: -10px;
    cursor: pointer;
  }
`;

const BannerContent = styled(FlexColumn)`
  gap: 4px;
`;

const BannerTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
`;

const BannerDescription = styled.p`
  font-size: 11px;
  line-height: 17px;
`;

const BannerNotify = styled.p`
  color: #64646d;
  font-size: 11px;
  font-style: italic;
  line-height: 17px;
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

const PUSH_NOW = 'UP_NOW';
const PUSH_TIME = 'UP_OPTIONS';
const PUSH_GOLDEN_HOUR = 'UP_GOLDEN';
const PUSH_GOLDEN_HOUR_ID = 8004;

const BodyPushService = ({
  data = {},
  schedules,
  onSelectService,
  getActiveCheckbox,
  classified,
  quantity,
  onChangeQuantity,
  upTimes,
  setUpTimes,
  dataCalcService,
  showTooltipError,
  setShowTooltipError,
  showTooltipErrorTimer,
  setShowTooltipErrorTimer,
  selectedService
}) => {
  const [showBanner, setShowBanner] = useState(true);
  const onClickBanner = () => {
    window.location.href = 'https://muaban.net/wiki/thay-doi-bang-gia-day-tin';
  };

  const onCloseBanner = e => {
    e.stopPropagation();
    setShowBanner(false);
  };

  if (!Object.keys(data || {}).length > 0)
    return (
      <BodyWrapper>
        <ModalLoader />
      </BodyWrapper>
    );

  return (
    <BodyWrapper>
      {showBanner && (
        <BannerWrapper onClick={onClickBanner}>
          <Image
            src="/icons/20/discount.svg"
            width={20}
            height={20}
            quality={100}
            alt=""
          />
          <BannerContent>
            <BannerTitle>Giảm giá lên đến 30%</BannerTitle>
            <BannerDescription>
              Khi mua từ <b>3 lượt</b> đối với <b>tất cả các dịch vụ đẩy tin</b>
            </BannerDescription>
            <BannerNotify>*Áp dụng riêng cho từng loại khung giờ</BannerNotify>
          </BannerContent>

          <Image
            src="/icons/20/x-circle.svg"
            width={20}
            height={20}
            alt=""
            quality={100}
            className="close-button"
            onClick={onCloseBanner}
          />
        </BannerWrapper>
      )}

      {Object.keys(data).length > 0 &&
        data?.options?.map(item => (
          <PushServiceItem
            item={item}
            data={data}
            schedules={schedules}
            onSelectService={onSelectService}
            getActiveCheckbox={getActiveCheckbox}
            classified={classified}
            quantity={quantity}
            onChangeQuantity={onChangeQuantity}
            upTimes={upTimes}
            setUpTimes={setUpTimes}
            dataCalcService={dataCalcService}
            showTooltipError={showTooltipError}
            setShowTooltipError={setShowTooltipError}
            showTooltipErrorTimer={showTooltipErrorTimer}
            setShowTooltipErrorTimer={setShowTooltipErrorTimer}
            selectedService={selectedService}
            key={item?.invoice_type}
          />
        ))}
    </BodyWrapper>
  );
};

const FooterPushService = ({
  selectedService,
  selectedCoupon,
  setSelectedCoupon,
  setOpenCoupon,
  dataCalcService = {},
  upTimes,
  classified,
  categoryConfig,
  updateDataTracking,
  onClose,
  setIsBuySucceed,
  setIsNotEnoughMoney,
  setDataPayment
}) => {
  const [loading, setLoading] = useState(false);

  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const gaBeginCheckout = (quantity, service) => {
    const discount = service.discount / 100;
    const amount = service.final_amount * quantity;
    const customerType = self.is_new ? 'new' : 'returning';

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: 'VND',
        value: amount ?? 0,
        customer_type: customerType,
        items: [
          {
            item_id: Constant.upService.id,
            item_name: Constant.upService.name,
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            price: service.amount,
            quantity: quantity,
            discount: discount
          }
        ]
      },
      customer_type: customerType,
      user_id: classified.user_id ?? null,
      post_id: classified.id ?? null
    });
  };

  const gaPurchase = (invoice, service) => {
    const discount = service.discount / 100;
    const customerType = self.is_new ? 'new' : 'returning';

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'UP',
      ecommerce: {
        transaction_id: invoice.tran_code ?? null,
        currency: 'VND',
        value: invoice.amount ?? 0,
        customer_type: customerType,
        post_categorylvl1: classified.category_id,
        post_categorylvl2: classified.subcategory_id,
        post_categorylvl3: classified?.property_type ?? null,
        items: [
          {
            item_id: Constant.upService.id,
            item_name: Constant.upService.name,
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            price: service.amount,
            quantity: invoice.quantity,
            discount: discount
          }
        ]
      },
      customer_type: customerType,
      user_id: classified.user_id ?? null,
      post_id: classified.id ?? null,
      job_type: categoryConfig[classified.job_types[0]]?.name ?? null
    });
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

    const resp = await manageServices.buyService(params);
    if (resp.success) {
      gaPurchase(resp.data, dataCalcService);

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

      localStorage.removeItem('push-service');
      updateDataTracking(classified?.id);
      onClose();
      setIsBuySucceed(true);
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
    setLoading(false);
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
          onClick={() => setOpenCoupon(true)}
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
                  quality={100}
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
          disabled={loading}
          style={{ width: isMobile ? '115px' : '220px' }}
          onClick={onBuy}
        >
          Thanh toán
        </Button>
      </BuyZone>
    </FooterWrapper>
  );
};

const PushService = ({
  open,
  onClose,
  classified,
  categoryConfig,
  updateDataTrackingUpNow,
  setIsBuySucceed
}) => {
  const [dataPushService, setDataPushService] = useState({});
  const [selectedService, setSelectedService] = useState({});
  const [selectedCoupon, setSelectedCoupon] = useState({});
  const [coupon, setCoupon] = useState({});
  const [openCoupon, setOpenCoupon] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [upTimes, setUpTimes] = useState([]);
  const [dataCalcService, setDataCalcService] = useState({});
  const [isNotEnoughMoney, setIsNotEnoughMoney] = useState(false);
  const [dataPayment, setDataPayment] = useState({});
  const [showTooltipError, setShowTooltipError] = useState(false);
  const [showTooltipErrorTimer, setShowTooltipErrorTimer] = useState(false);

  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    }
  } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    if (Object.keys(dataPushService || {}).length > 0) {
      const dataLocal = JSON.parse(localStorage.getItem('push-service'));
      if (dataLocal) {
        const currentService = dataLocal?.selected_service;
        const currentCoupon = dataLocal?.selected_coupon;
        const currentUptimes = dataLocal?.up_times;
        const currentDataCalc = dataLocal?.data_calc;
        const currentQuantity = dataLocal?.quantity;

        const findService = dataPushService?.options.find(
          o => o.service_code == currentService?.service_code
        );

        if (findService?.error_message != currentService?.error_message) {
          setSelectedService({});
          setSelectedCoupon({});
          setUpTimes({});
        } else {
          setSelectedService(currentService);
          setSelectedCoupon(currentCoupon);
          setUpTimes(currentUptimes);
        }

        // Tính toán lại xem khung giờ đẩy có thay đổi hay không
        if (findService?.is_golden != currentService.is_golden) {
          setShowTooltipError(true);
          return;
        } else {
          setShowTooltipError(false);
        }

        if (
          Object.keys(currentService).length > 0 &&
          currentUptimes.length > 0 &&
          currentService.service_code != PUSH_NOW &&
          Object.keys(dataPushService).length > 0
        ) {
          const calcCurrent = calcService(
            currentUptimes,
            currentQuantity,
            dataPushService.service_end,
            currentService,
            currentService.service_code == PUSH_GOLDEN_HOUR
          );
          setDataCalcService(calcCurrent);

          if (calcCurrent.up_days != currentDataCalc.up_days) {
            setShowTooltipErrorTimer(true);
            return;
          } else {
            setShowTooltipErrorTimer(false);
          }
        } else {
          setDataCalcService(currentDataCalc);
        }
      }
    }
  }, [dataPushService]);

  useEffect(() => {
    getUpSetting(classified?.id);
  }, []);

  useEffect(() => {
    if (selectedService.service_code == PUSH_NOW) {
      const day = new Date();
      let hour = day.getHours();
      setDataCalcService({
        total_amount: selectedService.service_prices[0].final_amount,
        quantity: 1,
        up_days: 1,
        up_times: [hour + 1]
      });
      return;
    }

    if (
      Object.keys(selectedService).length > 0 &&
      upTimes.length > 0 &&
      selectedService.service_code != PUSH_NOW &&
      Object.keys(dataPushService).length > 0
    ) {
      const calc = calcService(
        upTimes,
        quantity,
        dataPushService.service_end,
        selectedService,
        selectedService.service_code == PUSH_GOLDEN_HOUR
      );
      setDataCalcService(calc);
    } else {
      setDataCalcService({});
    }
  }, [quantity, selectedService.service_code, upTimes, dataPushService]);

  useEffect(() => {
    trackingUpJob();
  }, []);

  const calcService = (upTimes, quantity, service_end, item, isGoldenHour) => {
    const getValue = item.function_text
      ? new Function('return ' + item.function_text)()
      : null;

    // Tách khung giờ vàng và khung giờ thường
    let upTimesNormal = [];
    let upTimesGold = [];

    for (const time of upTimes) {
      if (item.up_golden.includes(time)) {
        upTimesGold.push(time);
      } else {
        upTimesNormal.push(time);
      }
    }

    // Lấy quantity khung giờ thường
    const quantityNormal = timesForQuantity(
      upTimesNormal,
      quantity,
      new Date(service_end)
    );

    // Lấy quantity khung giờ vàng
    const quantityGold = timesForQuantity(
      upTimesGold,
      quantity,
      new Date(service_end)
    );

    // Lấy service_prices khung giờ thường
    const servicePricesNormal = item.service_prices.filter(
      i => i.service_id == 8002
    );

    // Lấy service_prices khung giờ vàng
    const servicePricesGold = item.service_prices.filter(
      i => i.service_id == 8004
    );

    const { amount, discount } = calcInfoByQuantity(
      quantityNormal,
      servicePricesNormal
    );
    const { amount: amountGold, discount: discountGold } = calcInfoByQuantity(
      quantityGold,
      servicePricesGold
    );

    let data = {};

    if (isGoldenHour) {
      data = getValue(
        upTimesGold,
        quantity,
        new Date(service_end),
        amountGold,
        discountGold
      );
    } else {
      data = getValue(
        upTimes,
        quantity,
        new Date(service_end),
        amount,
        amountGold,
        discount,
        discountGold
      );
    }
    return data;
  };

  /**
   *
   * @param {*} quantity
   * @returns lấy amount, discount với khoản thuộc số lần thuộc service_prices
   */
  const calcInfoByQuantity = (quantity, servicePrices) => {
    const belongsToQuantity = servicePrices?.find(
      s => s.quantity_from <= quantity && quantity <= s.quantity_to
    );
    return {
      amount: belongsToQuantity?.amount || 0,
      discount: belongsToQuantity?.discount || 0
    };
  };

  /**
   *
   * @param {*} upTimes
   * @param {*} countQuantity
   * @param {*} dateServiceEnd
   * @returns
   * dựa trên function_text
   */
  const timesForQuantity = (upTimes, countQuantity, dateServiceEnd) => {
    var quantity = 0;
    var currentDate = new Date();
    var hasStarted = false;

    upTimes = upTimes.sort((a, b) => a - b);

    if (currentDate > dateServiceEnd) {
      return 0;
    }

    for (var dayIndex = 0; dayIndex < countQuantity; dayIndex++) {
      var currentDay = new Date(
        new Date(new Date().setHours(0, 0, 0, 0)).setDate(
          new Date(new Date().setHours(0, 0, 0, 0)).getDate() +
            parseInt(dayIndex)
        )
      );

      for (var timeIndex = 0; timeIndex < upTimes.length; timeIndex++) {
        var scheduledTime = new Date(
          new Date(currentDay.setHours(0, 0, 0, 0)).setHours(
            currentDay.getHours() + upTimes[timeIndex]
          )
        );

        if (scheduledTime > dateServiceEnd) {
          break;
        }

        if (scheduledTime > currentDate) {
          quantity += 1;
        } else if (!hasStarted) {
          if (countQuantity === 1) {
            hasStarted = true;
            countQuantity += 1;
          }
        }
      }
    }

    return quantity;
  };

  const getUpSetting = async id => {
    const resp = await manageServices.getJobUpSetting({ id });

    if (resp.success) {
      setDataPushService(resp.data);
    }
  };

  const trackingUpJob = item => {
    const catConfig = categoryConfig || {};

    dataLayer.push({
      event: 'push_posting',
      button_name: 'Mua dịch vụ đẩy tin',
      post_id: classified.id,
      post_category: catConfig[classified.category_id]?.name || '',
      post_category2: catConfig[classified.subcategory_id]?.name || '',
      post_category3: classified.job_types
        ? catConfig[classified.job_types[0]]?.name || ''
        : '',
      user_id: self?.id ?? null,
      user_type: RankInfo[loyalty?.loyalty_id]?.title || ''
    });
  };

  const onSelectService = item => {
    if (!item.error_message) {
      if (item.service_code != selectedService.service_code) {
        setSelectedService(item);
        if (item.service_code == PUSH_GOLDEN_HOUR) {
          setUpTimes(item.up_golden);
        } else {
          setUpTimes([]);
        }
      } else {
        setSelectedService({});
        setUpTimes([]);
      }
      setSelectedCoupon({});
      setShowTooltipError(false);
      setShowTooltipErrorTimer(false);
      setQuantity(1);
    }
  };

  const getActiveCheckbox = (item, checkbox) => {
    if (checkbox) {
      if (item.error_message) {
        return '/icons/form/radio-disabled.svg';
      } else if (item.service_code == selectedService.service_code) {
        return '/icons/form/radio-check.svg';
      } else {
        return '/icons/form/radio-uncheck.svg';
      }
    } else {
      if (item.service_code == selectedService.service_code) {
        return true;
      } else {
        return false;
      }
    }
  };

  const onChangeQuantity = (type, item, newQuantity) => {
    if (type == 'minus') {
      if (quantity > 1) {
        setQuantity(quantity - 1);
      }
    }

    if (type == 'plus') {
      if (quantity < item.max_up_days) {
        setQuantity(quantity + 1);
      }
    }

    if (type == 'input') {
      setQuantity(+newQuantity);
    }
  };

  const onSelectCoupon = (coupon = {}) => {
    setSelectedCoupon(coupon);
    setOpenCoupon(false);
    setCoupon({});
  };

  const setCurrentCoupon = currentCoupon => {
    if (currentCoupon.id != coupon.id) {
      setCoupon(currentCoupon);
    } else {
      setCoupon({});
    }
  };

  const handleOtherPayment = () => {
    const hash = queryString.parse(location.hash);
    hash.classified_id = classified?.id;
    hash.action = 'push_service';
    const returnUrl = `${Resources.url.rootUrl}${
      router.pathname
    }#${queryString.stringify(hash)}`;

    const url = Resources.mbnPages.deposit({
      is_vln: 1,
      up_posting: true,
      up_amount: dataPayment?.amount || 0,
      returnUrl
    });

    const dataLocal = {
      up_times: upTimes,
      selected_service: selectedService,
      selected_coupon: selectedCoupon,
      data_calc: dataCalcService,
      quantity: quantity
    };

    localStorage.setItem('push-service', JSON.stringify(dataLocal));

    redirectToMBN(url, true, false);
  };

  return (
    <>
      <Popup
        open={open}
        onClose={() => {
          onClose();
          localStorage.removeItem('push-service');
        }}
        scrollBody={true}
        noPadding={true}
        closeWhenClickOutside={false}
        width="560px"
        height={isMobile ? null : '640px'}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        headerConfig={{ title: 'Mua dịch vụ đẩy tin' }}
        body={
          <BodyPushService
            data={dataPushService}
            schedules={schedules}
            onSelectService={onSelectService}
            getActiveCheckbox={getActiveCheckbox}
            classified={classified}
            quantity={quantity}
            onChangeQuantity={onChangeQuantity}
            upTimes={upTimes}
            setUpTimes={setUpTimes}
            dataCalcService={dataCalcService}
            showTooltipError={showTooltipError}
            setShowTooltipError={setShowTooltipError}
            showTooltipErrorTimer={showTooltipErrorTimer}
            setShowTooltipErrorTimer={setShowTooltipErrorTimer}
            selectedService={selectedService}
          />
        }
        footerStyle={{
          padding: '0',
          boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.20)'
        }}
        footer={
          <FooterPushService
            selectedService={selectedService}
            selectedCoupon={selectedCoupon}
            setSelectedCoupon={setSelectedCoupon}
            setOpenCoupon={setOpenCoupon}
            dataCalcService={dataCalcService}
            upTimes={upTimes}
            classified={classified}
            categoryConfig={categoryConfig}
            updateDataTracking={updateDataTrackingUpNow}
            onClose={onClose}
            setIsBuySucceed={setIsBuySucceed}
            setIsNotEnoughMoney={setIsNotEnoughMoney}
            setDataPayment={setDataPayment}
          />
        }
      />

      {openCoupon && (
        <Popup
          isSubModal={true}
          open={openCoupon}
          onClose={() => {
            setOpenCoupon(false);
            setCoupon({});
          }}
          scrollBody={true}
          noPadding={true}
          width="560px"
          height={isMobile ? null : '640px'}
          type={isMobile ? PopupType.mobileFull : PopupType.center}
          headerConfig={{ title: 'Mã khuyến mãi' }}
          body={
            <BodyCoupon
              currentCoupon={coupon}
              setCurrentCoupon={setCurrentCoupon}
              dataCalcService={dataCalcService}
              selectedService={selectedService}
              selectedCoupon={selectedCoupon}
            />
          }
          footerStyle={{ borderTop: 'none', justifyContent: 'center' }}
          footer={
            <Button
              variant={ButtonVariant.solidBlue}
              style={{ width: '360px' }}
              onClick={() => onSelectCoupon(coupon)}
            >
              Áp dụng
            </Button>
          }
        />
      )}

      {isNotEnoughMoney && (
        <Popup
          isSubModal={true}
          open={isNotEnoughMoney}
          closeWhenClickOutside={false}
          type={PopupType.center}
          width="344px"
          height="217px"
          body={
            <NotEnoughMoney
              onClose={() => setIsNotEnoughMoney(false)}
              handleOtherPayment={handleOtherPayment}
            />
          }
        />
      )}
    </>
  );
};

export default PushService;
