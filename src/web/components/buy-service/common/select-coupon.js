import styled from 'styled-components';

const CouponWrapper = styled.div`
  padding: 8px 16px;
  display: flex;
  justify-content: space-between;
`;

const CouponLabel = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > img {
    width: 24px;
    height: 24px;
  }

  > span {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
`;

const HasCoupon = styled.div`
  display: flex;
  height: 22px;
  align-items: center;
  cursor: pointer;

  > .left-coupon,
  > .right-coupon {
    width: 12px;
    height: 22px;
  }

  > .left-coupon {
    background: url('/images/buy-service/left-coupon.png') center center
      no-repeat;
  }

  > .right-coupon {
    background: url('/images/buy-service/right-coupon.png') center center
      no-repeat;
  }

  > .code {
    height: 22px;
    padding: 0 4px;

    font-size: 12px;
    font-weight: 700;
    line-height: 18px;
    color: var(--default);
    border-top: solid 1px var(--default);
    border-bottom: solid 1px var(--default);
  }
`;

const ChooseCoupon = styled.div`
  cursor: pointer;
  display: flex;
  gap: 4px;
  align-items: center;

  > .dot {
    background-color: #bf1d28;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  > .text {
    font-size: 15px;
    font-weight: 400;
    line-height: 23px;
    color: #b1b3b5;
  }
`;

export const SelectCoupon = ({ coupon, hasCoupon, onOpenCoupon }) => (
  <CouponWrapper>
    <CouponLabel>
      <img src="/icons/buy-service/coupon.svg" alt="coupon" />
      <span>Mã giảm giá</span>
    </CouponLabel>

    {coupon ? (
      <HasCoupon onClick={onOpenCoupon}>
        <div className="left-coupon" />
        <span className="code">{coupon.code}</span>
        <div className="right-coupon" />
      </HasCoupon>
    ) : (
      <ChooseCoupon onClick={onOpenCoupon}>
        {hasCoupon && <div className="dot" />}
        <span className="text">Chọn mã khuyến mãi</span>
        <img src="/icons/buy-service/arrow-coupon.svg" alt="arrow-right" />
      </ChooseCoupon>
    )}
  </CouponWrapper>
);
