import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant, Resources } from '@/resources';
import { manageServices, userServices } from '@/services';
import { useRouter } from 'next/router';
import queryString from 'query-string';
import { useState } from 'react';
import { Button, ButtonVariant } from '../../form';
import Popup, { PopupType } from '../../popup';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { RankInfo, getServiceName, toVND } from '@/utils/common';
import { LineGrey } from '../../jobseeker/style';
import { toast } from 'react-toastify';
import { NotEnoughMoney } from '.';

const BodyPushClassified = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;

  .amount {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
  }

  .image_push_now {
    max-width: calc(480px - 32px);

    ${device.down.md`
      max-width: calc(100vw - 32px);
    `}
  }
`;

const Description = styled.div`
  padding: 12px;
  border-radius: 8px;
  background-color: #f4f3f6;

  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #000;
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

const TitlePush = styled.div`
  font-family: Arial;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
`;

const PopupDescribe = ({
  activeDescribe,
  setActiveDescribe,
  dataDescribe = {},
  classified = {},
  updateDataTracking,
  setIsBuySucceed,
  setActiveTab,
  categoryConfig = {}
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, loyalty }
    },
    dispatch
  } = useAppContext();
  const router = useRouter();

  const [isNotEnoughMoney, setIsNotEnoughMoney] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataPayment, setDataPayment] = useState(null);

  const trackingPurchasePush = invoice => {
    const discount = `${dataDescribe.discount}%`;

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
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            item_list_id: null,
            item_list_name: null,
            item_variant: null,
            location_id: null,
            price: invoice.amount,
            quantity: 1
          }
        ]
      }
    });
  };

  const pushNow = async () => {
    setLoading(true);
    const day = new Date();
    let hour = day.getHours();
    let params = {
      up_days: 1,
      job_up_times: [[hour + 1]],
      quantity: dataDescribe.quantity,
      classified_id: dataDescribe.classified_id,
      service_date: day.toISOString().split('T')[0],
      description: classified.title
    };

    dataLayer.push({
      event: 'begin_checkout',
      ecommerce: {
        currency: 'VND',
        value: dataDescribe?.amount ?? 0,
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
            item_category: categoryConfig[classified.category_id]?.name,
            item_category2: categoryConfig[classified.subcategory_id]?.name,
            item_list_id: null,
            item_list_name: null,
            item_variant: null,
            location_id: null,
            price: dataDescribe?.amount ?? 0,
            quantity: 1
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

      trackingPurchasePush(resp.data);

      const self = await userServices.getSelf();

      if (self.success) {
        dispatch({
          type: userAction.LOGIN,
          payload: { self: self.data }
        });
      }

      const account = await userServices.getAccount();
      if (account.success) {
        dispatch({
          type: userAction.SET_ACCOUNT,
          payload: { account: account.data }
        });
      }

      updateDataTracking(classified.id);
      setIsBuySucceed(true);
      setActiveDescribe(false);
      setLoading(false);
      setActiveTab('pushed');
    } else {
      toast.error(resp.error.message);
    }
  };

  const handleOtherPayment = () => {
    const hash = queryString.parse(location.hash);
    hash.classified_id = classified.id;
    hash.action = 'push_now';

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

  const renderFooter = () => (
    <>
      <Button
        variant={ButtonVariant.solidBlue}
        onClick={pushNow}
        disabled={loading}
      >
        <span>
          Thanh toán{' '}
          {dataDescribe.final_amount > 0 &&
            `${toVND(dataDescribe.final_amount)}`}
        </span>
      </Button>
    </>
  );

  return (
    <>
      <Popup
        open={activeDescribe}
        onClose={() => setActiveDescribe(false)}
        closeWhenClickOutside={false}
        type={isMobile ? PopupType.pinBottom70Percent : PopupType.center}
        height={!isMobile ? '680px' : '100%'}
        width="480px"
        headerConfig={{ title: 'Đẩy tin ngay', hasClose: true }}
        footer={renderFooter()}
        body={
          <BodyPushClassified>
            <img
              src="/images/push-classified/up-now.gif"
              alt=""
              className="image_push_now"
            />
            <Description>
              Tin đăng ngay lập tức được đẩy lên vị trí đầu tiên của trang
            </Description>

            <LineGrey height="1px" />

            <AmountWrapper>
              <TitlePush>Chi tiết thanh toán</TitlePush>
              <AmountItemWrapper>
                <AMountItem>
                  <span className="amount">Tổng số lượt đẩy</span>
                  <span className="amount">{dataDescribe.quantity} lượt</span>
                </AMountItem>

                <AMountItem>
                  <span className="amount">Đơn giá</span>
                  <Discount>
                    <span className="amount">{toVND(dataDescribe.amount)}</span>
                  </Discount>
                </AMountItem>

                <AMountItem>
                  <DiscountPercentWrapper>
                    <span className="amount">Khuyến mãi hiện tại</span>
                    {dataDescribe.discount > 0 && (
                      <span className="percent">-{dataDescribe.discount}%</span>
                    )}
                  </DiscountPercentWrapper>

                  <span className="amount">
                    {dataDescribe.final_amount > 0 &&
                      `-${toVND(
                        dataDescribe.amount - dataDescribe.final_amount
                      )}`}
                  </span>
                </AMountItem>

                <AMountItem>
                  <span className="amount-total-title">Thành tiền</span>
                  <span className="amount-total">
                    {toVND(dataDescribe.final_amount)}
                  </span>
                </AMountItem>
              </AmountItemWrapper>
            </AmountWrapper>
          </BodyPushClassified>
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
    </>
  );
};

export default PopupDescribe;
