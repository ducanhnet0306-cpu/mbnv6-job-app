import { device } from '@/styles/break-points';
import Image from 'next/image';
import styled, { css } from 'styled-components';

const BodyCouponWrapper = styled.div`
  display: flex;
  flex-direction: column;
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

const DiscountWrapper = styled.div`
  display: flex;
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

const CouponList = ({ coupons, onSelect, getActive, loading, style }) => {
  return (
    <>
      {coupons?.length > 0 && !loading ? (
        <BodyCouponWrapper style={style}>
          {coupons?.map(coupon => (
            <CouponWrapper
              onClick={() => onSelect(coupon)}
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
                    src={getActive(coupon)}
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
              />
            </div>
            <p>Bạn chưa có mã giảm giá nào</p>
          </div>
        </EmptyCoupon>
      )}
    </>
  );
};

export default CouponList;
