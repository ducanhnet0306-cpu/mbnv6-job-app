import { Constant } from '@/resources';
import { couponServices } from '@/services';
import { ModalLoader } from '../common';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import CouponList from '../common/coupon-list';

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

const BodyCoupon = ({
  currentCoupon,
  setCurrentCoupon,
  result,
  selectedCoupon,
  quantity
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
      service_code: 'JOB',
      amount: result?.totalPrice,
      service_quantity: quantity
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
    <CouponList
      coupons={coupons}
      loading={loading}
      onSelect={onSelectCoupon}
      getActive={getActiveCheckbox}
    />
  );
};

export default BodyCoupon;
