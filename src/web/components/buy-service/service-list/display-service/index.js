import React, { memo, useState } from 'react';
import {
  CheckboxWrapper,
  DisplayInfo,
  InfoDisplay,
  OptionsWrapper,
  PurchaseDisplayWrapper,
  ShowDisplay,
  UnitPrice,
  UnitPriceWrapper
} from './style';
import Image from 'next/image';
import { numberWithDots } from '@/utils/common';
import { useAppContext } from '@/context';
import DisplayDropdown from '../../common/display-dropdown';

const DisplayService = ({
  item,
  isCheck,
  isHaveCheck,
  classified,
  onChangeOption,
  onAddToCart,
  onChangeCheck,
  valueDisplay,
  setValueDisplay,
  optionsDisplay
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const onChangeOptionsDisplay = item => {
    setValueDisplay(item);
  };

  return (
    <PurchaseDisplayWrapper>
      <ShowDisplay>
        <CheckboxWrapper onClick={onChangeCheck}>
          {isHaveCheck ? (
            <Image
              src="/icons/checkbox-icon-active-disable.svg"
              width={20}
              height={20}
              alt=""
            />
          ) : isCheck ? (
            <Image
              src="/icons/checkbox-icon-active.svg"
              width={20}
              height={20}
              alt=""
            />
          ) : (
            <Image
              src="/icons/checkbox-icon.svg"
              width={20}
              height={20}
              alt=""
            />
          )}

          <p>Chọn mua dịch vụ hiển thị</p>
        </CheckboxWrapper>
        <DisplayInfo>
          <p>Số ngày hiển thị:</p>
          <OptionsWrapper>
            <DisplayDropdown
              onChange={onChangeOptionsDisplay}
              value={valueDisplay}
              options={optionsDisplay}
              style={{ width: '220px', height: '40px' }}
            />

            {!isMobile && (
              <UnitPriceWrapper>
                <span>Đơn giá:</span>
                <UnitPrice>
                  {numberWithDots(1000)}/<span>ngày</span>
                </UnitPrice>
              </UnitPriceWrapper>
            )}
          </OptionsWrapper>
          <InfoDisplay>
            <p>
              Số ngày hiển thị còn lại: <b>7 ngày</b>
            </p>
            {isMobile && (
              <UnitPriceWrapper>
                <span>Đơn giá:</span>
                <UnitPrice>
                  {numberWithDots(1000)}/<span>ngày</span>
                </UnitPrice>
              </UnitPriceWrapper>
            )}
          </InfoDisplay>
        </DisplayInfo>
      </ShowDisplay>
    </PurchaseDisplayWrapper>
  );
};

export default memo(DisplayService);
