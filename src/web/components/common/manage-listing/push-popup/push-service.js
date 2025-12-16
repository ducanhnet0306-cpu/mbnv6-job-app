import React, { useEffect, useState } from 'react';
import Popup, { PopupType } from '../../popup';
import { useAppContext } from '@/context';
import { schedules } from './schedules';
import { manageServices } from '@/services';
import { BodyCoupon } from './style';
import { Button, ButtonVariant } from '../../form';
import { RankInfo } from '@/utils/common';
import { Resources } from '@/resources';
import { NotEnoughMoney } from '.';
import queryString from 'query-string';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';
import { useRouter } from 'next/router';
import BodyPushService from './body-push-service';
import FooterPushService from './footer-push-service';

const PUSH_NOW = 'UPJOB_NOW';
const PUSH_GOLDEN_HOUR = 'UPJOB_GOLDEN';

const PushService = ({
  open,
  onClose,
  classified,
  categoryConfig,
  updateDataTracking,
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
    const returnUrl = encodeURIComponent(
      `${Resources.url.rootUrl}${router.pathname}#${queryString.stringify(
        hash
      )}`
    );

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
        zIndex={8001}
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
            data={dataPushService}
            selectedService={selectedService}
            selectedCoupon={selectedCoupon}
            setSelectedCoupon={setSelectedCoupon}
            setOpenCoupon={setOpenCoupon}
            dataCalcService={dataCalcService}
            upTimes={upTimes}
            classified={classified}
            categoryConfig={categoryConfig}
            updateDataTracking={updateDataTracking}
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
          zIndex={8002}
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
          zIndex={8003}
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
