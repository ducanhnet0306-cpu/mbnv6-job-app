import React, { memo, useRef, useState } from 'react';
import {
  CheckboxWrapper,
  DisplayInfo,
  DisplayItem,
  Options,
  OptionsDisplayWrapper,
  OptionsWrapper,
  PurchaseDisplayWrapper,
  ShowDisplay,
  UnitPriceWrapper
} from './style';
import Image from 'next/image';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { UnitPrice } from '../style';

const PurchaseDisplay = ({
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
  const ref = useRef();

  const [openOptionsDays, setOpenOptionsDays] = useState(false);

  useOnClickOutside(ref, () => {
    if (openOptionsDays) setOpenOptionsDays(false);
  });

  const onOpenOptions = () => {
    setOpenOptionsDays(!openOptionsDays);
  };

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
            <Options ref={ref} onClick={onOpenOptions}>
              <span>{valueDisplay.name}</span>
              <Image
                src="/icons/chevron-down.svg"
                width={16}
                height={16}
                alt=""
              />

              {openOptionsDays && (
                <OptionsDisplayWrapper>
                  {optionsDisplay.map(option => (
                    <DisplayItem onClick={() => onChangeOptionsDisplay(option)}>
                      <span className="display_name">{option.name}</span>
                      {option.is_free ? (
                        <span className="used">0/{option.max_limit}</span>
                      ) : (
                        <span className="discount">-{option.discount}%</span>
                      )}
                    </DisplayItem>
                  ))}
                </OptionsDisplayWrapper>
              )}
            </Options>

            <UnitPriceWrapper>
              <span>Đơn giá:</span>
              <UnitPrice>
                1000/<span>ngày</span>
              </UnitPrice>
            </UnitPriceWrapper>
          </OptionsWrapper>
          <p>
            Số ngày hiển thị còn lại: <b>7 ngày</b>
          </p>
        </DisplayInfo>
      </ShowDisplay>
    </PurchaseDisplayWrapper>
  );
};

export default memo(PurchaseDisplay);
