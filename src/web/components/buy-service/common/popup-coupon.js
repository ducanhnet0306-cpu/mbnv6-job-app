import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import Image from 'next/image';
import React, { memo, useState } from 'react';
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

const PopupCoupon = ({ onChange, coupons, onClose, selectedCoupon }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [coupon, setCoupon] = useState(selectedCoupon);

  const onApplyCoupon = item => {
    if (item) {
      onChange(item);
    } else {
      onChange({});
    }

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

  const getActivated = item => item.id === coupon?.id;

  const footer = (
    <Button
      variant={ButtonVariant.solidDarker}
      onClick={() => onApplyCoupon(coupon)}
    >
      Áp dụng
    </Button>
  );

  const body = (
    <CouponWrapper>
      {coupons.map(coupon => (
        <CouponItem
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
            <span className="sub-desc">{coupon.sub_desc}</span>
          </CouponTitle>
          <CouponContent>
            <ul>
              {coupon.desc.map(desc => (
                <li>{desc}</li>
              ))}
            </ul>
          </CouponContent>
        </CouponItem>
      ))}
    </CouponWrapper>
  );

  return (
    <Popup
      open
      scrollBody
      onClose={onClose}
      isSubModal={true}
      width="400px"
      height={!isMobile && '540px'}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      closeWhenClickOutside={false}
      pinMarginTop="248px"
      headerConfig={{ title: 'Mã khuyến mãi' }}
      footer={footer}
      body={body}
    />
  );
};

PopupCoupon.defaultProps = {
  coupons: [
    {
      id: 1,
      code: '2N06T1',
      desc: ['Áp dụng cho hóa đơn trên 200k', 'Sử dụng đến 31/12/2023'],
      sub_desc: 'Giảm 59k',
      is_disabled: false
    },
    {
      id: 2,
      code: '2N06T2',
      desc: ['Áp dụng cho dịch vụ Vip1, Vip2', 'Sử dụng đến 31/12/2023'],
      sub_desc: 'Giảm 59k',
      is_disabled: true
    },
    {
      id: 3,
      code: '2N06T2',
      desc: ['Áp dụng cho dịch vụ Vip1, Vip2', 'Sử dụng đến 31/12/2023'],
      sub_desc: 'Giảm 59k',
      is_disabled: true
    },
    {
      id: 4,
      code: '2N06T2',
      desc: ['Áp dụng cho dịch vụ Vip1, Vip2', 'Sử dụng đến 31/12/2023'],
      sub_desc: 'Giảm 59k',
      is_disabled: true
    },
    {
      id: 5,
      code: '2N06T2',
      desc: ['Áp dụng cho dịch vụ Vip1, Vip2', 'Sử dụng đến 31/12/2023'],
      sub_desc: 'Giảm 59k',
      is_disabled: true
    }
  ],
  selectedCoupon: {},
  onChange: () => void 0,
  onClose: () => void 0
};

export default memo(PopupCoupon);
