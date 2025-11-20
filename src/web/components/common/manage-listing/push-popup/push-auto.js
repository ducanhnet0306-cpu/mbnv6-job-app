import { manageServices, userServices } from '@/services';
import Popup, { PopupType } from '../../popup';
import { useRouter } from 'next/router';
import { useAppContext } from '@/context';
import { Fragment, useEffect, useState } from 'react';
import { NotEnoughMoney } from '.';
import {
  RankInfo,
  formatDate,
  getServiceName,
  numberOnly,
  toCommas,
  toVND
} from '@/utils/common';
import { Button, ButtonVariant } from '../../form';
import { LineGrey } from '../../jobseeker/style';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { userAction } from '@/context/actions/user-action';
import queryString from 'query-string';
import { Constant, Resources } from '@/resources';
import { toast } from 'react-toastify';
import Table from '../../table';

/** PopupPushAuto. */

const PriceTableWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  .title_price_table {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

const PopupPushAuto = ({
  open,
  setOpen,
  classified,
  updateDataTracking,
  setIsBuySucceed,
  setActiveTab,
  categoryConfig
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    },
    dispatch
  } = useAppContext();
  const router = useRouter();

  const [countDays, setCountDays] = useState(1);
  const [upsPerDay, setUpsPerDay] = useState(1);
  const [upSetting, setUpSetting] = useState({});
  const [upOptions, setUpOptions] = useState([]);
  const [totalUpQuantity, setTotalUpQuantity] = useState(0);
  const [totalPush, setTotalPush] = useState(0);
  const [upTimes, setUpTimes] = useState([]);
  const [isNotEnoughMoney, setIsNotEnoughMoney] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const [discountPrice, setDiscountPrice] = useState(0);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [openPushHistoryExpected, setOpenPushHistoryExpected] = useState(false);
  const [openPriceTable, setOpenPriceTable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataHistory, setDataHistory] = useState([]);
  const [dataPayment, setDataPayment] = useState(null);

  //----------------Effects-------------------
  useEffect(() => {
    if (classified) {
      getUpSetting(classified.id);
      getHistoryData();
    }
  }, [classified]);

  useEffect(() => {
    if (upSetting) {
      calcPrice(upSetting, totalUpQuantity);
    }
  }, [totalUpQuantity, countDays, upSetting]);

  useEffect(() => {
    if (
      countDays > 0 &&
      upsPerDay > 0 &&
      upOptions.length > 0 &&
      upSetting.service_end
    ) {
      const upTimes = generateUpTimes(
        upsPerDay,
        countDays,
        upSetting.service_end
      );

      let upQuantity = 0;
      upTimes.forEach(upTime => {
        upQuantity += upTime.length;
      });

      // sort theo khung giờ từ nhỏ -> lớn
      const sortUptimes = upTimes.map(upTime => {
        const sort = upTime.sort(function (a, b) {
          return a - b;
        });
        return sort;
      });

      setTotalUpQuantity(upQuantity);
      setTotalPush(countDays * upsPerDay);
      setUpTimes(sortUptimes);
    }
  }, [countDays, upsPerDay, upSetting.service_end, upOptions]);

  //----------------Functions-------------------
  const getHistoryData = async () => {
    const resp = await manageServices.getHistoryPush({ id: classified.id });

    if (resp.success && resp.data?.waiting) {
      setDataHistory(resp.data.waiting);
    }
  };

  const onMinus = () => {
    setCountDays(prev => +prev - 1);
  };

  const onPlus = () => {
    setCountDays(prev => +prev + 1);
  };

  const getBeginOfDay = date => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  };

  /**
   * Lấy danh sách giờ ngẫu nhiên trong các khung giờ hợp lệ.
   */
  const getAvailableUpTimes = (startHour, endHour, upAt) => {
    const times = [];

    for (const upOption of upOptions) {
      if (
        startHour < upOption.start &&
        upOption.end < endHour &&
        upAt < upOption.start
      ) {
        const r = getRandomInt(upOption.end + 1, upOption.start + 1);
        times.push(r);
      }
    }

    return times;
  };

  function getRandomInt(max, min = 0) {
    return Math.floor(Math.random() * (max - min) + min);
  }

  const getUpOption = hour =>
    upOptions.find(u => u.start <= hour && hour <= u.end);

  /**
   * Tạo danh sách lịch đẩy theo ngày.
   * @param {*} upCount Số lượt đẩy/ngày.
   * @param {*} availableTimes Khung giờ trống trong ngày. Ngày đầu now->24h, ngày hết hạn 0->end_hour, ngày còn lại full lịch.
   * @param {*} hasFirstUp Lượt đẩy đầu tiên trong toàn bộ lịch đẩy (có thể không phải ngày đầu tiên).
   * @param {*} histories Lịch chờ đẩy trong ngày.
   * @returns
   */
  const generateUpTimePerDay = (
    upCount,
    availableTimes,
    hasFirstUp,
    histories
  ) => {
    let times = [];
    if (upCount >= availableTimes.length) {
      times = [...availableTimes];
    } else {
      const temp = [...availableTimes];
      const upHourHistories = histories.map(u => u.up_hour);

      // Lấy ra khung giờ còn trống không trùng lịch chờ đẩy.
      const availableTimesRemoveHistory = temp.filter(availableTime => {
        const availableTimeUpOption = getUpOption(availableTime);
        return (
          upHourHistories.length === 0 ||
          upHourHistories.some(
            t2 => getUpOption(t2)?.id !== availableTimeUpOption?.id
          )
        );
      });

      let finalAvailableTimes = [];

      for (let count = 0; count < upCount && temp.length > 0; count++) {
        // Check tổng lượt đẩy trong ngày (lịch chờ đẩy + số lượt đẩy đã chọn) so với số khung giờ có thể đẩy trong ngày.
        // tổng > số khung giờ: có khung giờ đẩy nhiều lần.
        const sumUpCount = upHourHistories.length + upCount;

        if (sumUpCount > availableTimes.length) {
          finalAvailableTimes = temp;
        } else {
          finalAvailableTimes = availableTimesRemoveHistory;
        }

        if (finalAvailableTimes.length > 0) {
          const randomIndex = getRandomInt(finalAvailableTimes.length);
          // Check sẽ lấy khung giờ trống gần nhất trong lượt đầu tiên. khi mua dịch vụ và random các khung giờ còn lại
          if (hasFirstUp && count == 0) {
            times.push(finalAvailableTimes[0]);
            finalAvailableTimes.splice(0, 1);
          } else {
            times.push(finalAvailableTimes[randomIndex]);
            finalAvailableTimes.splice(randomIndex, 1);
          }
        }
      }
    }

    return times;
  };

  const getUpTimesPerDayByHistory = day => {
    const upAtHistorys = dataHistory.filter(
      item => new Date(item.up_at).getDate() == new Date(day).getDate()
    );

    return upAtHistorys.map(item => ({
      ...item,
      up_hour: new Date(item.up_at).getHours()
    }));
  };

  const generateUpTimes = (upsPerDay, upDays, serviceEnd) => {
    const upTimes = [];
    let upTimesPerDayByHistory = [];
    const upAt = new Date().getHours();
    const endDate = new Date(serviceEnd);

    let availableTimes = [];

    let day = new Date();
    const now = new Date();
    let dayCount = 1;

    let hasFirstUp = false;

    while (
      getBeginOfDay(day) <= getBeginOfDay(serviceEnd) &&
      dayCount <= upDays
    ) {
      const isFirstDay = getBeginOfDay(now) === getBeginOfDay(day);
      const isEndOfService = getBeginOfDay(day) === getBeginOfDay(serviceEnd);
      // Ngày hết hạn dịch vụ cho phép up đến giờ hết hạn.
      if (isEndOfService) {
        availableTimes = getAvailableUpTimes(0, endDate.getHours(), 0);
      } else if (isFirstDay) {
        // Ngày đầu tiên cho phép up từ now -> cuối ngày.
        availableTimes = getAvailableUpTimes(upAt, 24, upAt);
      } else {
        // Các ngày còn lại đc phép up tối đa khung giờ.
        let t = [];
        for (const upOption of upOptions) {
          const r = getRandomInt(upOption.end + 1, upOption.start + 1);
          t.push(r);
        }
        availableTimes = [...t];
      }

      if (isFirstDay) {
        hasFirstUp = availableTimes.length > 0;
      } else if (dayCount === 2 && !hasFirstUp) {
        hasFirstUp = true;
      } else {
        hasFirstUp = false;
      }

      if (availableTimes.length > 0) {
        upTimesPerDayByHistory = getUpTimesPerDayByHistory(day);
        upTimes.push(
          generateUpTimePerDay(
            upsPerDay,
            availableTimes,
            hasFirstUp,
            upTimesPerDayByHistory
          )
        );
      } else if (isFirstDay) {
        // Không có lịch đẩy.
        upTimes.push(null);
      }

      day.setDate(day.getDate() + 1);
      dayCount++;
    }

    return upTimes;
  };

  const getUpSetting = async id => {
    const resp = await manageServices.getJobUpSetting({ id });

    if (resp.success) {
      setUpSetting(resp.data);

      if (resp.data.up_counts) {
        setUpsPerDay(Math.max(...resp.data.up_counts));
      }

      if (resp.data.up_options) {
        setUpOptions(resp.data.up_options);
      }

      setCountDays(1);

      if (resp.data.message) {
        toast.error(resp.data.message);
        setOpen(false);
      }
    }
  };

  const trackingPurchasePush = (
    invoice,
    upQuantities,
    upDays,
    servicePrice
  ) => {
    const discount = `${servicePrice.discount}%`;

    dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
    dataLayer.push({
      event: 'purchase',
      ecommerce: {
        currency: 'VND',
        value: invoice.amount ?? 0,
        customer_type: null,
        transaction_id: invoice?.tran_code ?? null,
        coupon: null,
        tax: null,
        shipping: null,
        user_id: invoice?.user_id ?? null,
        post_id: invoice?.id ?? null,
        items: [
          {
            item_id: Constant.upService.id,
            item_name: Constant.upService.name,
            affiliation: null,
            coupon: null,
            discount,
            index: 0,
            item_brand: null,
            item_list_id: null,
            item_list_name: null,
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            item_variant: null,
            location_id: null,
            price: invoice.amount,
            quantity: null
          }
        ]
      }
    });
  };

  const buyPushAuto = async () => {
    const upTimesAfterCalc = generateUpTimes(
      upsPerDay,
      countDays,
      upSetting.service_end
    );

    if (upTimes[0].length !== upTimesAfterCalc[0].length) {
      toast.warning('Đã quá thời gian thanh toán');
      setOpen(false);
      return;
    }

    setLoading(true);
    const service = upSetting.service_prices.find(
      i =>
        i.quantity_from <= totalUpQuantity && totalUpQuantity <= i.quantity_to
    );
    if (!service) {
      console.error('Không tìm thấy bảng giá');
      return;
    }

    let params = {
      up_days: countDays,
      job_up_times: upTimes,
      service_id: upSetting.service_id,
      quantity: totalUpQuantity,
      amount: service.amount,
      classified_id: classified.id,
      description: classified.title
    };

    dataLayer.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: 'VND',
        value: params.amount ?? 0,
        customer_type: null,
        transaction_id: null,
        coupon: null,
        tax: null,
        shipping: null,
        items: [
          {
            item_id: Constant.upService.id,
            item_name: Constant.upService.name,
            affiliation: null,
            coupon: null,
            discount: 0,
            index: 0,
            item_brand: null,
            item_list_id: null,
            item_list_name: null,
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            item_variant: null,
            location_id: null,
            price: params?.amount ?? 0,
            quantity: null
          }
        ]
      }
    });

    const resp = await manageServices.buyService(params);

    if (resp.success) {
      if (resp.data?.warning_code == 'account_balance_is_not_enough') {
        setDataPayment(resp.data);
        setIsNotEnoughMoney(true);
        toast.error('Số tiền trong ví không đủ để thanh toán');
        return;
      }
      trackingPurchasePush(resp.data, resp.data.quantity, countDays, service);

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

      updateDataTracking(classified.id);
      setOpen(false);
      setIsBuySucceed(true);
      setLoading(false);
      setActiveTab('waiting_push');
    } else {
      setLoading(false);
      toast.error(resp.error.message);
    }
  };

  const calcPrice = (option, quantity) => {
    const service = option.service_prices?.find(
      e => e.quantity_from <= quantity && quantity <= e.quantity_to
    );

    if (service) {
      setTotalAmount(service.final_amount * quantity);
      setDiscountPrice(
        Math.round(service.amount * (service.discount / 100) * quantity)
      );
      setDiscountPercent(service.discount);
    } else {
      setTotalAmount(0);
      setDiscountPrice(0);
      setDiscountPercent(0);
    }
  };

  const handleOtherPayment = () => {
    const hash = queryString.parse(location.hash);
    hash.classified_id = classified.id;
    hash.action = 'push_auto';
    const returnUrl = `${Resources.url.rootUrl}${
      router.pathname
    }#${queryString.stringify(hash)}`;

    router.push(
      Resources.mbnPages.deposit({
        invoice_id: dataPayment.id,
        returnUrl,
        is_vln: 1
      })
    );
  };

  const getNextDate = day => {
    return new Date().getTime() + parseInt(day) * 24 * 60 * 60 * 1000;
  };

  const renderFooter = () => (
    <Button
      variant={ButtonVariant.solidBlue}
      onClick={buyPushAuto}
      disabled={loading}
    >
      <span>Thanh toán {totalAmount > 0 && `${toVND(totalAmount)}`}</span>
    </Button>
  );

  const columnsPriceTable = [
    {
      id: 'buy_turn',
      label: 'Số lượt mua',
      align: 'center',
      render: (item, index) => (
        <span>
          {index !== upSetting.service_prices.length - 1 ? (
            <span>
              {item.quantity_from} - {item.quantity_to} lượt
            </span>
          ) : (
            <span>{item.quantity_from} lượt trở lên</span>
          )}
        </span>
      )
    },
    {
      id: 'discount',
      label: 'Giảm giá',
      align: 'center',
      render: item => <span>{item.discount}%</span>
    },
    {
      id: 'final_amount',
      label: 'Thành tiền',
      align: 'center',
      render: item => <span>{toCommas(item.final_amount)}/lượt</span>
    }
  ];

  if (upSetting.max_up_days > 0) {
    return (
      <>
        <Popup
          open={open}
          onClose={() => setOpen(false)}
          scrollBody={true}
          closeWhenClickOutside={false}
          type={isMobile ? PopupType.mobileFull : PopupType.center}
          width="480px"
          height={!isMobile && '680px'}
          headerConfig={{ title: 'Đẩy tin tự động', hasClose: true }}
          footer={renderFooter()}
          body={
            <PushAuto
              option={upSetting}
              onMinus={onMinus}
              onPlus={onPlus}
              countDays={countDays}
              setCountDays={setCountDays}
              quantity={upsPerDay}
              setQuantity={setUpsPerDay}
              upQuantity={totalUpQuantity}
              totalPush={totalPush}
              totalAmount={totalAmount}
              discountPrice={discountPrice}
              discountPercent={discountPercent}
              setOpenPushHistoryExpected={setOpenPushHistoryExpected}
              setOpenPriceTable={setOpenPriceTable}
              getUpOption={getUpOption}
              upTimes={upTimes}
              getNextDate={getNextDate}
            />
          }
        />

        {isNotEnoughMoney && (
          <Popup
            open={isNotEnoughMoney}
            closeWhenClickOutside={false}
            isSubModal={true}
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

        {openPushHistoryExpected && (
          <PushHistoryExpected
            open={openPushHistoryExpected}
            setOpen={setOpenPushHistoryExpected}
            upTimes={upTimes}
            getRandomInt={getRandomInt}
            getUpOption={getUpOption}
            getNextDate={getNextDate}
          />
        )}

        {openPriceTable && (
          <Popup
            open={openPriceTable}
            closeWhenClickOutside={false}
            onClose={() => setOpenPriceTable(false)}
            isSubModal={true}
            type={isMobile ? PopupType.mobileFull : PopupType.center}
            width="480px"
            height={!isMobile && '680px'}
            headerConfig={{ title: 'Giảm giá đẩy tin', hasClose: true }}
            body={
              <PriceTableWrapper>
                <span className="title_price_table">
                  Mua càng nhiều giảm càng lớn
                </span>
                <Table
                  columns={columnsPriceTable}
                  rows={upSetting.service_prices}
                />
              </PriceTableWrapper>
            }
          />
        )}
      </>
    );
  }
};

export default PopupPushAuto;

/** End of PopupPushAuto. */

/** PushAuto. */

const TitlePushWrapper = styled.div`
  background-color: #f4f3f6;
  width: 100%;
  padding: 12px;
  border-radius: 16px;

  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #000000;
`;

const PushAutoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  .tooltip {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }

  .discount_title {
    color: #078959;
  }

  .image_push_auto {
    margin: 0 auto;
    max-width: calc(480px - 32px);

    ${device.down.md`
      max-width: calc(100vw - 32px);
    `}
  }
`;

const TurnPushWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TurnPushWrapperRow = styled(TurnPushWrapper)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const TurnPush = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
`;

const TurnPushItem = styled.div`
  width: 100%;
  height: 50px;
  text-align: center;
  padding-top: 16px;
  border-radius: 4px;
  border: 1px solid #b1b3b5;
  background-color: #ffffff;
  cursor: pointer;

  &.active {
    background-color: #dcf4fd;
    border: 1px solid #084ab9;
    color: #084ab9;
  }
`;

const CalculateDayWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;

  img {
    cursor: pointer;
  }
`;

const NumberWrapper = styled.input`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 32px;
  border: 1px solid #dadcdf;
  border-radius: 4px;
  text-align: center;

  font-family: Arial;
  font-size: 15px;
  line-height: 23px;
`;

const ShowPushClassified = styled.div`
  display: flex;
  gap: 4px;
  cursor: pointer;

  .show-title {
    font-family: Arial;
    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: #b1b3b5;
    border-bottom: 1px solid #b1b3b5;
  }

  .active {
    color: #000000;
    border-bottom: 1px solid;
  }
`;

const TitlePush = styled.div`
  font-family: Arial;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
`;

const AmountWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const AmountItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background-color: #edf8fc;
  border-radius: 16px;
  padding: 12px;
  width: 100%;
`;

const AMountItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  .amount {
    font-family: Arial;
    font-size: 13px;
    line-height: 20px;
    color: #64646d;
  }

  .amount-total-title,
  .amount-total {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    font-weight: 700;
  }

  .discount {
    text-decoration: line-through;
  }
`;

const Discount = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const TotalUpWrapper = styled.div`
  font-family: Arial;
  font-size: 14px;
  line-height: 21px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Notify = styled.div`
  font-family: Arial;
  font-size: 12px;
  font-style: italic;
  line-height: 18px;
  color: #808089;
`;

const TooltipWrapper = styled.div`
  position: relative;
  width: 28px;
  height: 28px;
`;

const Tooltip = styled.div`
  background: #454749;
  padding: 6px;
  border-radius: 2px;
  position: absolute;
  bottom: 43px;
  right: -4px;
  width: 177px;
  white-space: break-spaces;
  text-align: center;

  span {
    font-family: Arial;
    font-size: 12px;
    line-height: 13.8px;
    color: #ffffff;
  }

  &::before {
    content: ' ';
    right: 10px;
    border: solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    border-width: 8px;
    margin-left: calc(9px * -1);
    top: 100%;
    border-top-color: var(--cement-darker);
  }
`;

const DiscountPercentWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  .percent {
    background-color: #bf1d28;
    border-radius: 8px;
    width: fit-content;
    height: 15px;
    padding: 0.5px 4px;

    font-size: 10px;
    font-weight: 700;
    line-height: 15px;
    color: #ffffff;
  }
`;

const PushAuto = ({
  option = {},
  onMinus,
  onPlus,
  countDays,
  setCountDays,
  quantity,
  setQuantity,
  upQuantity,
  totalPush,
  totalAmount,
  discountPrice,
  discountPercent,
  setOpenPushHistoryExpected,
  setOpenPriceTable,
  getUpOption,
  upTimes = [],
  getNextDate
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (showTooltip) {
        setShowTooltip(false);
      }
    }, 5000);
    return () => clearTimeout(timeout);
  }, [showTooltip]);

  useEffect(() => {
    if (countDays > option?.max_up_days) {
      setCountDays(option?.max_up_days);
    }
  }, [countDays]);

  const onSelected = item => {
    setQuantity(item);

    if (quantity === item) {
      setQuantity(0);
    }
  };

  const onShowTooltip = () => {
    setShowTooltip(true);
  };

  const handleOpenPushHistoryExpected = () => {
    if (quantity > 0 && countDays > 0) {
      setOpenPushHistoryExpected(true);
    }
  };

  const handleOpenPriceTable = () => {
    setOpenPriceTable(true);
  };

  const handleChangeDays = e => {
    let value = numberOnly(e.target.value);
    if (value <= 0) {
      value = 1;
    }
    setCountDays(value);
  };

  return (
    <PushAutoWrapper>
      <img
        src="/images/push-classified/up-auto.gif"
        alt=""
        className="image_push_auto"
      />

      <TitlePushWrapper>
        Tự động đẩy tin lên vị trí đầu tiên của danh sách tin vào các khung giờ
        có lượt truy cập cao nhất trang trong ngày.
      </TitlePushWrapper>

      <LineGrey height="1px" />

      <TurnPushWrapper>
        <TitlePush>Thông tin dịch vụ:</TitlePush>
        <span className="tooltip">Số lượt đẩy trong 1 ngày?</span>
        <TurnPush>
          {option &&
            option?.up_counts &&
            option?.up_counts.map(item => (
              <TurnPushItem
                key={item}
                onClick={() => onSelected(item)}
                className={quantity === item && 'active'}
              >
                {item} lượt
              </TurnPushItem>
            ))}
        </TurnPush>
      </TurnPushWrapper>

      <TurnPushWrapperRow>
        <span className="tooltip">Số ngày đẩy tin?</span>
        <CalculateDayWrapper>
          {countDays <= 1 ? (
            <img
              src="/icons/minus-disabled.png"
              alt=""
              width={28}
              height={28}
            />
          ) : (
            <img
              src="/icons/minus.png"
              alt=""
              onClick={onMinus}
              width={28}
              height={28}
            />
          )}

          <NumberWrapper
            value={countDays}
            onChange={handleChangeDays}
            maxLength={3}
          />

          {countDays >= option?.max_up_days ? (
            <TooltipWrapper onClick={onShowTooltip}>
              <img
                src="/icons/plus-disable.png"
                alt=""
                width={28}
                height={28}
              />
              {showTooltip && (
                <Tooltip>
                  <span>
                    Số ngày đẩy tin không được vượt quá số ngày hiển thị
                  </span>
                </Tooltip>
              )}
            </TooltipWrapper>
          ) : (
            <img
              src="/icons/plus.png"
              alt=""
              onClick={onPlus}
              width={28}
              height={28}
            />
          )}
        </CalculateDayWrapper>
      </TurnPushWrapperRow>

      <PushInfoWrapper>
        <TurnPushWrapperRow>
          <div>
            {upQuantity > 0 && (
              <TotalUpWrapper>
                <span>
                  Tổng số lượt đẩy: <b>{upQuantity} lượt</b>
                </span>
              </TotalUpWrapper>
            )}
          </div>

          <ShowPushClassified onClick={handleOpenPushHistoryExpected}>
            <span
              className={`show-title ${
                countDays > 0 && quantity > 0 && 'active'
              }`}
            >
              Xem lịch đẩy tin của bạn
            </span>
          </ShowPushClassified>
        </TurnPushWrapperRow>

        <PushClassifiedWrapper>
          {upTimes?.length > 0 && (
            <>
              {upTimes?.length > 1 || quantity > 1 ? (
                <>
                  <li>
                    Lần đẩy tin đầu tiên vào{' '}
                    {`${getUpOption(upTimes[0][0])?.start}h - ${
                      getUpOption(upTimes[0][0])?.end
                    }h`}{' '}
                    ngày {formatDate(getNextDate(0), 'dd/MM/yyyy')}
                  </li>

                  <li>
                    Lần đẩy tin cuối cùng vào{' '}
                    {`${
                      getUpOption(
                        upTimes[upTimes?.length - 1][
                          upTimes[upTimes?.length - 1].length - 1
                        ]
                      )?.start
                    }h - ${
                      getUpOption(
                        upTimes[upTimes?.length - 1][
                          upTimes[upTimes?.length - 1].length - 1
                        ]
                      )?.end
                    }h`}{' '}
                    ngày{' '}
                    {formatDate(getNextDate(upTimes?.length - 1), 'dd/MM/yyyy')}
                  </li>
                </>
              ) : (
                <li>
                  Lần đẩy tin tiếp theo vào{' '}
                  {`${getUpOption(upTimes[0][0])?.start}h - ${
                    getUpOption(upTimes[0][0])?.end
                  }h`}{' '}
                  ngày {formatDate(getNextDate(0), 'dd/MM/yyyy')}
                </li>
              )}
            </>
          )}
        </PushClassifiedWrapper>

        {upQuantity < totalPush && (
          <Notify>
            *Số lượt đẩy tin tự động giảm do thời điểm mua dịch vụ nằm sau các
            khung giờ đẩy mặc định của hệ thống.
          </Notify>
        )}
      </PushInfoWrapper>

      <LineGrey height="1px" />

      <AmountWrapper>
        <TitlePush>Chi tiết thanh toán:</TitlePush>
        <AmountItemWrapper>
          <AMountItem>
            <span className="amount">Tổng số lượt đẩy</span>
            <span className="amount">{upQuantity || 0} lượt</span>
          </AMountItem>

          <AMountItem>
            <span className="amount">Đơn giá</span>
            <Discount>
              <span className="amount">
                {toVND(option?.service_prices[0].amount)}
              </span>
            </Discount>
          </AMountItem>

          <AMountItem>
            <DiscountPercentWrapper>
              <span className="amount">Khuyến mãi hiện tại</span>
              {discountPercent > 0 && (
                <span className="percent">-{discountPercent}%</span>
              )}
            </DiscountPercentWrapper>

            <span className="amount">
              {discountPrice > 0 ? `-${toVND(discountPrice)}` : toVND(0)}
            </span>
          </AMountItem>

          <AMountItem>
            <span className="amount-total-title">Thành tiền</span>
            <span className="amount-total">{toVND(totalAmount)}</span>
          </AMountItem>
        </AmountItemWrapper>
      </AmountWrapper>
    </PushAutoWrapper>
  );
};

/** End of PushAuto. */

/** AutoPushSchedules. */
const PushClassifiedWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 12px;

  li {
    font-family: Arial;
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    text-align: left;
    color: #64646d;
  }
`;

const PushInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const BodyHistoryExpectedContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 32px;

  ${device.down.md`
    padding: 16px 16px;
  `}
`;

const BodyHistoryExpectedContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 12px;
`;

const BodyHistoryContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${props => props.isPadding && '0 12px'};

  span {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }
`;

const PushHistoryExpected = ({
  open,
  setOpen,
  upTimes,
  getUpOption,
  getNextDate
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <Popup
      open={open}
      onClose={() => setOpen(false)}
      closeWhenClickOutside={false}
      isSubModal={true}
      scrollBody={true}
      type={isMobile ? PopupType.mobileFull : PopupType.center}
      height={!isMobile && '540px'}
      width="480px"
      headerConfig={{
        title: 'Lịch đẩy tin',
        hasClose: true
      }}
      body={
        <BodyHistoryExpectedContentWrapper>
          <BodyHistoryContent>
            <span>
              Đây là lịch đẩy tin dự tính, lịch đẩy chính xác sẽ được cập nhật
              khi bạn mua dịch vụ
            </span>
          </BodyHistoryContent>
          <BodyHistoryExpectedContent>
            <BodyHistoryContent isPadding={true}>
              <span>Thời gian</span>
              <span>Ngày</span>
            </BodyHistoryContent>

            {upTimes.map((upTime, index) => (
              <Fragment key={index}>
                {upTime.map(item => (
                  <Fragment key={item}>
                    {upTime.length > 0 && (
                      <>
                        <LineGrey height="1px" />
                        <BodyHistoryContent isPadding={true}>
                          <span>{`${getUpOption(item)?.start}h - ${
                            getUpOption(item)?.end
                          }h`}</span>
                          <span>
                            {formatDate(getNextDate(index), 'dd/MM/yyyy')}
                          </span>
                        </BodyHistoryContent>
                      </>
                    )}
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </BodyHistoryExpectedContent>
        </BodyHistoryExpectedContentWrapper>
      }
    />
  );
};

/** End of AutoPushSchedules. */
