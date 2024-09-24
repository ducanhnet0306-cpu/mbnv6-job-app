import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { couponServices } from '@/services';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

const CouponWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 12px;

  > .activated {
    border: 1px solid var(--default);
    background-color: #dbeeff;
  }

  > .disabled {
    border: 1px solid #ecedef;
    background-color: #f4f3f6;
    cursor: not-allowed;
  }
`;

const CouponItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 8px;
  border: 1px solid #dadcdf;
  border-radius: 8px;
  background-color: #ffffff;
  cursor: pointer;
`;

const CouponTitle = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  .code {
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;
  }

  .sub-desc {
    width: fit-content;
    background-color: #bf1d28;
    padding: 0 8px;
    border-radius: 10px;

    font-size: 12px;
    line-height: 18px;
    color: #ffffff;
  }
`;

const RadioIcon = styled.div`
  position: relative;
  width: 20px;
  height: 20px;
`;

const CouponContent = styled.div`
  margin-left: 20px;

  li {
    font-size: 13px;
    line-height: 19.5px;
    color: #717375;
  }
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
      font-weight: 400;
      line-height: 21px;
      text-align: center;
      color: #000;
    }
  }
`;

const LoadingWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
`;

const PopupCoupon = ({ onChange, onClose, selectedCoupon, cart }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [coupon, setCoupon] = useState(selectedCoupon);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCoupons();
  }, []);

  const onApplyCoupon = () => {
    onChange(coupon);
    onClose();
  };

  const onSelectCoupon = item => {
    if (coupon?.id === item.id) {
      setCoupon(null);
    } else {
      if (!item.is_disabled) {
        setCoupon(item);
      }
    }
  };

  const getCoupons = async () => {
    const resp = await couponServices.getMyCoupons({
      site_id: Constant.siteId,
      category_id: Constant.posting_categories.category_id,
      subcategory_id: Constant.posting_categories.subcategory_id,
      service_code: 'SERVICE_CART',
      amount: cart.amount
    });
    if (resp.success) {
      setCoupons(resp.data || []);
    }
    setLoading(false);
  };

  const getActivated = item => item.id === coupon?.id;

  const emptyCoupon = (
    <EmptyCoupon>
      <div className="content">
        <div className="image">
          <Image
            src="/images/buy-service/empty-coupon.png"
            alt="empty coupon"
            fill
          />
        </div>
        <p>Bạn chưa có mã giảm giá nào</p>
      </div>
    </EmptyCoupon>
  );

  const footer = (
    <Button
      variant={ButtonVariant.solidDarker}
      onClick={() => onApplyCoupon()}
      disabled={coupons.length === 0}
    >
      Áp dụng
    </Button>
  );

  const renderLoading = (
    <LoadingWrapper>
      <div className="block-spinner" />
    </LoadingWrapper>
  );

  const body = (
    <>
      {coupons.length > 0 ? (
        <CouponWrapper>
          {coupons.map(coupon => (
            <CouponItem
              key={coupon.id}
              className={`${coupon.is_disabled ? 'disabled' : ''} ${
                getActivated(coupon) ? 'activated' : ''
              } `}
              onClick={() => onSelectCoupon(coupon)}
            >
              <CouponTitle>
                <RadioIcon>
                  {coupon.is_disabled ? (
                    <Image src="/icons/radio-disable.svg" fill alt="" />
                  ) : getActivated(coupon) ? (
                    <Image src="/icons/radio-tick-check.svg" fill alt="" />
                  ) : (
                    <Image src="/icons/radio-uncheck.svg" fill alt="" />
                  )}
                </RadioIcon>
                <span className="code">{coupon.code}</span>
                <span className="sub-desc">{coupon.amount_display}</span>
              </CouponTitle>
              <CouponContent>
                <ul>
                  {coupon.descriptions?.map(desc => (
                    <li key={desc}>{desc}</li>
                  ))}
                </ul>
              </CouponContent>
            </CouponItem>
          ))}
        </CouponWrapper>
      ) : (
        emptyCoupon
      )}
    </>
  );

  return (
    <Popup
      open
      scrollBody
      onClose={onClose}
      isSubModal={true}
      width="400px"
      height={!isMobile ? '540px' : null}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      closeWhenClickOutside
      pinMarginTop="248px"
      headerConfig={{ title: 'Mã khuyến mãi' }}
      footer={footer}
      body={loading ? renderLoading : body}
    />
  );
};

PopupCoupon.defaultProps = {
  coupons: [],
  selectedCoupon: {},
  onChange: () => void 0,
  onClose: () => void 0
};

export default PopupCoupon;
