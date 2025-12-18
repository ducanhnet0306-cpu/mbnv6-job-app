import { Constant } from '@/resources';
import { couponServices } from '@/services';
import { ModalLoader } from '../common';
import Image from 'next/image';
import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';

const FlexRow = styled.div`
  display: flex;
`;

const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const BodyCouponWrapper = styled(FlexColumn)`
  gap: 16px;
  padding: 24px;

  ${device.down.lg`
    padding: 16px;
  `}
`;

const CouponWrapper = styled.div`
  display: flex;
  align-items: stretch;
  border: 1px solid #ff9f41;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 1px 4px 0 rgba(0, 83, 125, 0.12);
  cursor: pointer;
  user-select: none;

  ${props =>
    props.disabled &&
    css`
      box-shadow: 0 1px 4px 0 rgba(0, 83, 125, 0.12);
      border: none;
    `}
`;

const LeftTag = styled.div`
  background: ${props => (props.disabled ? '#D9D9D9' : '#ff9f41')};
  color: white;
  padding: 16px;
  width: 110px;
  min-width: 110px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  /* Hiệu ứng “răng cưa” bên phải */
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 6px;
    right: -10px;
    width: 14px;
    height: 100%;

    background: linear-gradient(
      to bottom,
      #fff 0px,
      #fff 10px,
      transparent 10px,
      transparent 20px
    );

    background-size: 5px 20px;
    background-repeat: repeat-y;
  }
`;

const CouponTitle = styled.p`
  color: #fff;
  font-size: 13px;
  line-height: 20px;
`;

const CouponCode = styled.p`
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
`;

const RightTag = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  width: 100%;
`;

const DiscountWrapper = styled(FlexRow)`
  gap: 16px;
  justify-content: space-between;
  align-items: flex-start;

  > img {
    opacity: ${props => (props.disabled ? '0.3' : '1')};
  }

  > p {
    color: ${props => (props.disabled ? '#C9C9C9' : '#232027')};
  }
`;

const Expired = styled.p`
  color: ${props => (props.disabled ? '#C9C9C9' : '#808089')};
  font-size: 12px;
  line-height: 18px;
`;

const Description = styled.p`
  color: ${props => (props.disabled ? '#C9C9C9' : '#393540')};
  font-size: 12px;
  line-height: 18px;
  margin-top: 6px;
`;

const Discount = styled.p`
  color: #232027;
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
`;

const EmptyCoupon = styled.div`
  padding: 26px 18px;
  display: flex;
  justify-content: center;

  > .content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
    width: 312px;

    .image {
      position: relative;
      width: 207px;
      height: 207px;
    }

    > p {
      font-size: 14px;
      line-height: 21px;
      text-align: center;
      color: #000;
    }
  }
`;

const BodyCoupon = ({
  currentCoupon,
  setCurrentCoupon,
  result,
  selectedCoupon
}) => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (result?.totalPrice > 0) {
      getCoupons();
    } else {
      setLoading(false);
    }
  }, [result?.totalPrice]);

  useEffect(() => {
    if (Object.keys(selectedCoupon || {}).length > 0) {
      setCurrentCoupon(selectedCoupon);
    }
  }, [selectedCoupon]);

  const getCoupons = async () => {
    setLoading(true);
    const resp = await couponServices.getMyCoupons({
      site_id: Constant.siteId,
      category_id: Constant.posting_categories.category_id,
      subcategory_id: Constant.posting_categories.subcategory_id,
      service_code: 'JOBRV',
      amount: result?.totalPrice
    });
    if (resp.success) {
      setCoupons(resp.data || []);
    }
    setLoading(false);
  };

  const getActiveCheckbox = coupon => {
    if (coupon?.id == currentCoupon?.id) {
      return '/icons/form/tick-green.svg';
    } else {
      return '/icons/form/radio-uncheck.svg';
    }
  };

  const onSelectCoupon = coupon => {
    if (!coupon.is_disabled) {
      setCurrentCoupon(coupon);
    }
  };

  if (loading)
    return (
      <BodyCouponWrapper>
        <ModalLoader />
      </BodyCouponWrapper>
    );

  return (
    <>
      {coupons?.length > 0 && !loading ? (
        <BodyCouponWrapper>
          {coupons?.map(coupon => (
            <CouponWrapper
              onClick={() => onSelectCoupon(coupon)}
              key={coupon.id}
              disabled={coupon.is_disabled}
            >
              <LeftTag disabled={coupon.is_disabled}>
                <CouponTitle>Mã thưởng</CouponTitle>
                <CouponCode>{coupon?.code}</CouponCode>
              </LeftTag>
              <RightTag>
                <DiscountWrapper disabled={coupon.is_disabled}>
                  <Discount>Giảm {coupon?.amount_display}</Discount>
                  <Image
                    src={getActiveCheckbox(coupon)}
                    width={24}
                    height={24}
                    alt=""
                    className="checkbox"
                  />
                </DiscountWrapper>
                <Expired disabled={coupon.is_disabled}>
                  Hạn sử dụng đến {coupon?.expired_display}
                </Expired>
                <Description disabled={coupon.is_disabled}>
                  {coupon?.description}
                </Description>
              </RightTag>
            </CouponWrapper>
          ))}
        </BodyCouponWrapper>
      ) : (
        <EmptyCoupon>
          <div className="content">
            <div className="image">
              <Image
                src="/images/buy-service/empty-coupon.png"
                alt="empty coupon"
                fill
                priority={true}
                quantity={100}
              />
            </div>
            <p>Bạn chưa có mã giảm giá nào</p>
          </div>
        </EmptyCoupon>
      )}
    </>
  );
};

export default BodyCoupon;
