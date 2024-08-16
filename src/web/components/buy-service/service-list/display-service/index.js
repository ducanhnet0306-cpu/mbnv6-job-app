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

  useEffect(() => {
    if (config?.required) {
      const newItems = mapOptions.filter(item => !item.is_disabled);
      setValueDisplay(newItems[0]);
      onAddToCart({ ...newItems[0], service_id: config?.service_id });
    } else {
      setValueDisplay(null);
      onRemoveFromCart({ service_id: config?.service_id });
    }
  }, [config?.required]);

  // Nếu xóa hết item trong cart thì sẽ uncheck "Mua dịch vụ"
  useEffect(() => {
    if (cart.items.length === 0) {
      setIsCheck(false);
    }
  }, [cart]);

  //--------------------------Functions--------------------------
  const onChangeOptionsDisplay = item => {
    console.log('item: ', item);
    setValueDisplay(item);
    if (!config?.required) {
      setIsCheck(true);
    }

    onAddToCart({ ...item, service_id: config?.service_id });
  };

  const onChangeCheck = () => {
    const currentCheck = !isCheck;
    if (currentCheck) {
      setIsCheck(true);
      const newItems = mapOptions.filter(item => !item.is_disabled);
      setValueDisplay(newItems[0]);
      onAddToCart({ ...newItems[0], service_id: config?.service_id });
    } else {
      setIsCheck(false);
      setValueDisplay(null);
      onRemoveFromCart({ service_id: config?.service_id });
    }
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
