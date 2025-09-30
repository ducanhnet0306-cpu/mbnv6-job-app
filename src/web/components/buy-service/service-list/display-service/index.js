import { memo, useEffect, useImperativeHandle, useState } from 'react';
import {
  CheckboxWrapper,
  DisplayInfo,
  InfoDisplay,
  OptionsWrapper,
  PurchaseDisplayWrapper,
  ShowDisplay
} from './style';
import Image from 'next/image';
import DisplayItems from '../../common/display-items';
import { Constant } from '@/resources';
import { getDisplayServiceType } from '@/utils/common';

const DisplayService = ({
  classified,
  onAddToCart,
  onRemoveFromCart,
  config,
  serviceSettings,
  cart,
  serviceRefDisplay
}) => {
  const [isCheckDisplay, setIsCheckDisplay] = useState(false);
  const [valueDisplay, setValueDisplay] = useState(null);

  // Thêm cờ is_disabled vào list prices
  const mapOptions = config?.prices?.map(price => {
    const disabled =
      price.is_free && price.used >= price.max_limit ? true : false;

    return {
      ...price,
      is_disabled: disabled
    };
  });

  useImperativeHandle(
    serviceRefDisplay,
    () => {
      return {
        updateOption() {
          onChangeOptionsDisplay(config?.prices[1]);
        }
      };
    },
    [cart]
  );

  //--------------------------Effects--------------------------
  useEffect(() => {
    // Set default value.
    if (serviceSettings && !valueDisplay) {
      setValueDisplay(config?.prices[1]);
    }
  }, [serviceSettings]);

  useEffect(() => {
    if (classified?.is_expired) {
      setValueDisplay(config?.prices[1]);
      onAddToCart({
        ...config?.prices[1],
        service_id: config?.service_id,
        service_type: getDisplayServiceType(config.prices[1])
      });
    } else {
      setValueDisplay(null);
      onRemoveFromCart({ service_id: config?.service_id });
    }
  }, [classified?.is_expired]);

  // Nếu có item "Hiển thị" trong cart thì sẽ check dịch vụ tương ứng
  useEffect(() => {
    const newItem = cart?.items.find(
      item => item.service_id === Constant.serviceIds.display
    );
    if (newItem) {
      setIsCheckDisplay(true);
      setValueDisplay(newItem);
    } else {
      setIsCheckDisplay(false);
      setValueDisplay(null);
    }
  }, [cart]);

  //--------------------------Functions--------------------------
  const onChangeOptionsDisplay = item => {
    setValueDisplay(item);

    if (!classified?.is_expired) {
      setIsCheckDisplay(true);
    }

    onAddToCart({
      ...item,
      service_id: config?.service_id,
      service_type: getDisplayServiceType(item)
    });
  };

  const onChangeCheck = () => {
    if (!classified?.is_expired) {
      if (isCheckDisplay) {
        setIsCheckDisplay(false);
        setValueDisplay(null);
        onRemoveFromCart({ service_id: config?.service_id });
      } else {
        setIsCheckDisplay(true);
        setValueDisplay(config?.prices[1]);

        onAddToCart({
          ...config?.prices[1],
          service_id: config?.service_id,
          service_type: getDisplayServiceType(config?.prices[1])
        });
      }
    }
  };

  return (
    <PurchaseDisplayWrapper>
      <ShowDisplay>
        <CheckboxWrapper onClick={onChangeCheck}>
          {classified?.is_expired ? (
            <Image
              src="/icons/checkbox-icon-active-disable.svg"
              width={20}
              height={20}
              alt=""
            />
          ) : isCheckDisplay ? (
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
              Số ngày hiển thị còn lại:{' '}
              <b>
                {classified?.datas?.length > 0
                  ? classified?.datas?.find(
                      i => i.service_id === Constant.serviceIds.display
                    )?.quantity
                  : 0}{' '}
                ngày
              </b>
            </p>
          </InfoDisplay>

          {classified?.is_expired && (
            <span className="show-required">
              <p>
                <i>
                  *Bạn cần mua thêm ngày hiển thị để có thể mua thêm các dịch vụ
                  add-on khác
                </i>
              </p>
            </span>
          )}
        </DisplayInfo>
      </ShowDisplay>
    </PurchaseDisplayWrapper>
  );
};

export default memo(DisplayService);
