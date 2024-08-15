import React, { memo, useEffect, useState } from 'react';
import {
  CheckboxWrapper,
  DisplayInfo,
  InfoDisplay,
  OptionsWrapper,
  PurchaseDisplayWrapper,
  ShowDisplay
} from './style';
import Image from 'next/image';
import { numberWithDots } from '@/utils/common';
import { useAppContext } from '@/context';
import DisplayDropdown from '../../common/display-dropdown';
import DisplayItems from '../../common/display-items';

const DisplayService = ({
  item,
  classified,
  onAddToCart,
  onRemoveFromCart,
  config,
  serviceSettings,
  cart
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

  // Thêm cờ is_disabled vào list prices
  const mapOptions = config?.prices?.map(price => {
    const disabled =
      price.is_free && price.used >= price.max_limit ? true : false;

    return {
      ...price,
      is_disabled: disabled
    };
  });

  //--------------------------Effects--------------------------
  useEffect(() => {
    // Set default value.
    if (serviceSettings && !valueDisplay) {
      setValueDisplay(
        config?.prices?.find(item => item.id === config?.price.id)
      );
    }
  }, [serviceSettings]);

  // Case Required thì tự động add vào giỏ hàng
  useEffect(() => {
    if (config?.required) {
      onAddToCart({ ...valueDisplay, service_id: config?.id });
    }
  }, [config?.required]);

  useEffect(() => {
    if (isCheck) {
      const newItems = mapOptions.filter(item => !item.is_disabled);
      console.log('newItems: ', newItems);
      setValueDisplay(newItems[0]);

      onAddToCart({ ...newItems[0], service_id: config?.id });
    } else {
      setValueDisplay(null);
      onRemoveFromCart({ service_id: config?.id });
    }
  }, [isCheck]);

  // Nếu xóa hết item trong cart thì sẽ uncheck "Mua dịch vụ"
  useEffect(() => {
    if (cart.items.length === 0) {
      setIsCheck(false);
    }
  }, [cart]);

  //--------------------------Functions--------------------------
  const onChangeOptionsDisplay = item => {
    setValueDisplay(item);
    setIsCheck(true);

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
            <DisplayItems
              onChange={onChangeOptionsDisplay}
              options={mapOptions}
              value={valueDisplay}
            />
          </OptionsWrapper>
          <InfoDisplay>
            <p>
              Số ngày hiển thị còn lại: <b>7 ngày</b>
            </p>
          </InfoDisplay>
        </DisplayInfo>
      </ShowDisplay>
    </PurchaseDisplayWrapper>
  );
};

export default memo(DisplayService);
