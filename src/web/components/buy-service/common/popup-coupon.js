import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import Image from 'next/image';
import { useState } from 'react';
import styled from 'styled-components';
import CouponList from '../../common/coupon-list';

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

const PopupCoupon = ({ onChange, coupons, onClose, selectedCoupon }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [coupon, setCoupon] = useState(selectedCoupon);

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

  const getActiveCheckbox = c => {
    if (c?.id == coupon?.id) {
      return '/icons/form/tick-green.svg';
    } else {
      return '/icons/form/radio-uncheck.svg';
    }
  };

  const footer = (
    <Button
      variant={'solidGreen'}
      style={{ width: '360px' }}
      onClick={() => onApplyCoupon()}
      disabled={coupons.length === 0}
    >
      Áp dụng
    </Button>
  );

  const body = (
    <CouponList
      coupons={coupons}
      onSelect={onSelectCoupon}
      getActive={getActiveCheckbox}
    />
  );

  return (
    <Popup
      open
      scrollBody
      onClose={onClose}
      isSubModal={true}
      width="560px"
      height={isMobile ? null : '640px'}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      closeWhenClickOutside
      pinMarginTop="248px"
      headerConfig={{ title: 'Mã khuyến mãi' }}
      footerStyle={{ borderTop: 'none', justifyContent: 'center' }}
      footer={footer}
      body={body}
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
