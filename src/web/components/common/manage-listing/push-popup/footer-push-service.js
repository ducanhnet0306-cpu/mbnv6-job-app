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

const PUSH_NOW = 'UP_NOW';
const PUSH_TIME = 'UP_OPTIONS';
const PUSH_GOLDEN_HOUR = 'UP_GOLDEN';
const PUSH_GOLDEN_HOUR_ID = 8004;

const FooterPushService = ({
  data = {},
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
            disabled={data.message || loading}
            style={{ width: isMobile ? '115px' : '220px' }}
            onClick={onBuy}
          >
            Thanh toán
          </Button>
        </BuyZone>
      </FooterWrapper>
    );
  }
};

export default FooterPushService;
