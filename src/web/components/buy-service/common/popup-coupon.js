import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { useState } from 'react';
import CouponList from '../../common/coupon-list';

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
