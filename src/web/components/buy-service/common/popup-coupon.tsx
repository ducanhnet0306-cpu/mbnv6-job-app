import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { useState } from 'react';
import CouponList from '../../common/coupon-list';
import { Coupon } from '@/components/client/buy-service/type';

interface PopupCouponProps {
  coupons: Coupon[];
  selectedCoupon?: Coupon | null;
  onChange: (coupon: Coupon | null) => void;
  onClose: () => void;
}

const PopupCoupon: React.FC<PopupCouponProps> = ({
  onChange,
  coupons,
  onClose,
  selectedCoupon
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [coupon, setCoupon] = useState<Coupon | null>(selectedCoupon ?? null);

  const onApplyCoupon = () => {
    onChange(coupon);
    onClose();
  };

  const onSelectCoupon = (item: Coupon | null) => {
    if (coupon?.id === item?.id) {
      setCoupon(null);
    } else {
      if (!item?.is_disabled) {
        setCoupon(item);
      }
    }
  };

  const getActiveCheckbox = (c: Coupon) => {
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
      loading={false}
      style={{}}
    />
  );

  return (
    <Popup
      open
      scrollBody
      onClose={onClose}
      isSubModal={true}
      width="560px"
      height={isMobile ? undefined : '640px'}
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

export default PopupCoupon;
