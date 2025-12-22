import React, { useCallback, useEffect, useState } from 'react';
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
import { toast } from 'react-toastify';

const PUSH_NOW = 'UPJOB_NOW';
const PUSH_GOLDEN_HOUR = 'UPJOB_GOLDEN';
const PUSH_ID = {
  NORMAL: 8002,
  GOLDEN: 8004
};

const PushService = ({
  open,
  onClose,
  classified,
  categoryConfig,
  updateDataTracking,
  setIsBuySucceed,
  setWarningJobType,
  fetchAfterAction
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
  const [loading, setLoading] = useState(true);

  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    }
  } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    getUpSetting(classified?.id);
  }, []);

  // Xử lý case Nạp tiền thành công -> Back lại tiếp tục mua đẩy tin
  // Get data user đã chọn trước khi nạp tiền trong localStorage
  // So sánh data trong localStorage vs data hiện tại
  useEffect(() => {
    if (!dataPushService || Object.keys(dataPushService).length === 0) return;

    const dataLocal = getStoredPushData();
    if (!dataLocal) return;

    const {
      selected_service: currentService,
      selected_coupon: currentCoupon,
      up_times: currentUptimes,
      data_calc: currentDataCalc,
      quantity: currentQuantity
    } = dataLocal;

    // Tìm service hiện tại trong options
    const findService = dataPushService?.options?.find(
      o => o.service_code === currentService?.service_code
    );

    // Nếu ngày hết hạn < 1 ngày
    if (isServiceChanged(findService, currentService)) {
      setShowTooltipError(true);
      if (findService?.error_message !== currentService?.error_message) {
        resetInfoService();
      }
      return;
    }

    setSelectedService(currentService);
    setSelectedCoupon(currentCoupon);
    setUpTimes(currentUptimes);
    setQuantity(currentQuantity);

    // Recalculate nếu cần
    if (shouldRecalculate(currentService, currentUptimes, dataPushService)) {
      const calcCurrent = calcService(
        currentUptimes,
        currentQuantity,
        dataPushService.service_end,
        currentService,
        currentService.service_code === PUSH_GOLDEN_HOUR
      );

      const isDaysChanged = calcCurrent.up_days !== currentDataCalc.up_days;
      setShowTooltipErrorTimer(isDaysChanged);
      if (isDaysChanged) {
        setQuantity(1);
        setDataCalcService(calcCurrent);
      }
    } else {
      setDataCalcService(currentDataCalc);
      setShowTooltipErrorTimer(false);
    }
  }, [dataPushService]);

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

    if (shouldRecalculate(selectedService, upTimes, dataPushService)) {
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

  const isServiceChanged = (findService, currentService) => {
    if (!findService || !currentService) return false;
    return (
      findService.error_message !== currentService.error_message ||
      findService.is_golden !== currentService.is_golden
    );
  };

  const shouldRecalculate = (
    currentService,
    currentUptimes,
    dataPushService
  ) => {
    return (
      Object.keys(currentService).length > 0 &&
      currentUptimes.length > 0 &&
      currentService.service_code !== PUSH_NOW &&
      Object.keys(dataPushService).length > 0
    );
  };

  const getStoredPushData = () => {
    try {
      const dataLocal = localStorage.getItem('push-service');
      return dataLocal ? JSON.parse(dataLocal) : null;
    } catch (error) {
      return null;
    }
  };

  const calcService = (
    upTimes,
    quantity,
    service_end,
    serviceItem,
    isGoldenHour
  ) => {
    if (!upTimes?.length || !quantity || !serviceItem) {
      return null;
    }

    let calculationFn;
    try {
      calculationFn = serviceItem.function_text
        ? new Function('return ' + serviceItem.function_text)()
        : null;
    } catch (error) {
      return null;
    }

    if (!calculationFn) {
      return null;
    }

    // Tách khung giờ vàng và thường
    const { normal: normalTimeSlots, golden: goldenTimeSlots } =
      separateTimeSlots(upTimes, serviceItem.up_golden || []);

    // Lấy pricing cho từng loại
    const normalPrices = getServicePricesByType(
      serviceItem.service_prices,
      PUSH_ID.NORMAL
    );
    const goldenPrices = getServicePricesByType(
      serviceItem.service_prices,
      PUSH_ID.GOLDEN
    );

    // Tính toán cho từng loại
    const normalCalc = calcInfoByQuantity(
      normalTimeSlots.length * quantity,
      normalPrices
    );
    const goldenCalc = calcInfoByQuantity(
      goldenTimeSlots.length * quantity,
      goldenPrices
    );

    // Parse service end date
    const serviceEndDate = new Date(service_end);
    if (isNaN(serviceEndDate.getTime())) {
      return null;
    }

    // Execute calculation based on hour type
    try {
      if (isGoldenHour) {
        return calculationFn(
          goldenTimeSlots,
          quantity,
          serviceEndDate,
          goldenCalc.amount,
          goldenCalc.discount
        );
      }

      return calculationFn(
        upTimes,
        quantity,
        serviceEndDate,
        normalCalc.amount,
        goldenCalc.amount,
        normalCalc.discount,
        goldenCalc.discount
      );
    } catch (error) {
      return null;
    }
  };

  const separateTimeSlots = (upTimes, goldenHours) => {
    return upTimes.reduce(
      (acc, time) => {
        if (goldenHours.includes(time)) {
          acc.golden.push(time);
        } else {
          acc.normal.push(time);
        }
        return acc;
      },
      { normal: [], golden: [] }
    );
  };

  const getServicePricesByType = (servicePrices, serviceId) => {
    return servicePrices.filter(price => price.service_id === serviceId);
  };

  /**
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

  // Function lấy danh sách dịch vụ đẩy tin
  const getUpSetting = async id => {
    setLoading(true);
    const resp = await manageServices.getJobUpSetting({ id });

    if (resp?.success) {
      // Có message là tin đăng đã hết hạn
      // Đóng popup, show toast, remove localStorage và load lại danh sách nếu có
      if (resp?.data?.message) {
        if (fetchAfterAction) {
          fetchAfterAction();
        }
        onClose();
        toast.error(resp?.data?.message);
        localStorage.removeItem('push-service');
      } else {
        setDataPushService(resp?.data);
        setSelectedService(resp?.data?.options[0]);
      }
      // Phần này phải set loading khi api success để chặn case api error sẽ không mở popup
      setLoading(false);
    } else {
      toast.error(resp.error.message);
      onClose();
    }
  };

  const trackingUpJob = () => {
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
        setSelectedCoupon({});
        setShowTooltipError(false);
        setShowTooltipErrorTimer(false);
        setQuantity(1);
        if (item.service_code == PUSH_GOLDEN_HOUR) {
          setUpTimes(item.up_golden);
        } else {
          setUpTimes([]);
        }
      }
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
        return;
      }
    }

    if (type == 'plus') {
      if (quantity < item.max_up_days) {
        setQuantity(quantity + 1);
        return;
      }
    }

    if (type == 'input') {
      setQuantity(+newQuantity);
      return;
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
      quantity: quantity,
      classified_id: classified?.id
    };

    localStorage.setItem('push-service', JSON.stringify(dataLocal));

    redirectToMBN(url, true, false);
  };

  const resetInfoService = useCallback(() => {
    setSelectedService(dataPushService?.options?.[0] || {});
    setSelectedCoupon({});
  }, [dataPushService]);

  // Nếu có message -> Tin đăng hết hạn -> Không hiển thị gì hết
  if (dataPushService?.message) {
    return <></>;
  }

  return (
    <>
      <Popup
        open={open && !dataPushService?.message && !loading}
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
            setWarningJobType={setWarningJobType}
          />
        }
        footerStyle={{
          padding: '0',
          boxShadow: '0 1px 4px 0 rgba(0, 0, 0, 0.20)'
        }}
        footer={
          <FooterPushService
            data={dataPushService}
            setData={setDataPushService}
            selectedService={selectedService}
            selectedCoupon={selectedCoupon}
            setSelectedCoupon={setSelectedCoupon}
            setOpenCoupon={setOpenCoupon}
            dataCalcService={dataCalcService}
            setDataCalcService={setDataCalcService}
            upTimes={upTimes}
            classified={classified}
            categoryConfig={categoryConfig}
            updateDataTracking={updateDataTracking}
            onClose={() => {
              onClose();
              localStorage.removeItem('push-service');
            }}
            setIsBuySucceed={setIsBuySucceed}
            setIsNotEnoughMoney={setIsNotEnoughMoney}
            setDataPayment={setDataPayment}
            setShowTooltipError={setShowTooltipError}
            setShowTooltipErrorTimer={setShowTooltipErrorTimer}
            resetInfoService={resetInfoService}
            calcService={calcService}
            quantity={quantity}
            setQuantity={setQuantity}
            fetchAfterAction={fetchAfterAction}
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
