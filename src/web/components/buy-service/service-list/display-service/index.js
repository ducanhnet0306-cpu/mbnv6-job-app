import React, { memo, useEffect, useState } from 'react';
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
  classified,
  onAddToCart,
  config,
  serviceSettings
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const [isCheck, setIsCheck] = useState(false);
  const [valueDisplay, setValueDisplay] = useState(
    config?.prices.find(item => item.id === config?.defaultValue)
  );
  const [selectedPrice, setSelectedPrice] = useState(config?.prices[1]);

  // Case Required thì tự động add vào giỏ hàng
  useEffect(() => {
    if (config?.required) {
      onAddToCart({ ...selectedPrice, service_id: config?.id });
    }
  }, [config?.required]);

  useEffect(() => {
    // Set default value.
    if (serviceSettings && !valueDisplay) {
      setValueDisplay(
        config?.prices?.find(item => item.id === config?.price.id)
      );
    }
  }, [serviceSettings]);

  const onChangeOptionsDisplay = item => {
    setValueDisplay(item);
    setSelectedPrice(item);

    // Khi đã chọn tick mua dịch vụ hiển thị hoặc required
    // sẽ khi đè vào giỏ hàng
    if (isCheck || config?.required) {
      onAddToCart({ ...item, service_id: config?.id });
    }
  };

  const onChangeCheck = () => {
    setIsCheck(!isCheck);
  };

  return (
    <PurchaseDisplayWrapper>
      <ShowDisplay>
        <CheckboxWrapper onClick={onChangeCheck}>
          {config?.required ? (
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
              options={config?.prices}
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
