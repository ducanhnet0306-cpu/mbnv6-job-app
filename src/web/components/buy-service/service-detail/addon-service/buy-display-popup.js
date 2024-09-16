import { Button, ButtonVariant, RadioGroup } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import styled from 'styled-components';
import { useState } from 'react';
import { Constant } from '@/resources';
import { getDisplayServiceType, toVND } from '@/utils/common';
import { useAppContext } from '@/context';

const ContentWrapper = styled.div`
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Description = styled.div`
  font-weight: 400;
  line-height: 21px;
  font-size: 14px;
  color: #000;
`;

const DisplayButtons = styled.div`
  margin-top: 16px;
  display: flex;
  gap: 16px;
`;

const FreeBadge = styled.div`
  display: flex;
  width: 32px;
  height: 16px;
  padding: 0px 4px;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  background: ${props => (props.disabled ? '#dadcdf' : '#2c2d2f')};
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  line-height: 16px;
`;

const keyOfValue = 'id';
const DisplayRadio = ({ setSelectedOption, selectedOption, options }) => {
  const mappedOptions = options?.map(option => {
    const disabled = option.is_free ? option.used >= option.max_limit : false;
    const extra = option.is_free ? (
      <FreeBadge disabled={disabled}>
        {option.used}/{option.max_limit}
      </FreeBadge>
    ) : null;
    const name = option.is_free
      ? `${option.description} - ${option.quantity} ngày`
      : `${option.quantity} ngày/ ${toVND(
          option.amount - option.discount_amount
        )}`;

    return {
      id: option.id,
      name,
      disabled,
      extra
    };
  });

  const onChange = id => {
    setSelectedOption(options.find(item => item[keyOfValue] === id));
  };

  return (
    <RadioGroup
      keyOfValue={keyOfValue}
      onChange={onChange}
      value={selectedOption ? selectedOption[keyOfValue] : null}
      options={mappedOptions}
      label="Bạn cần mua thêm gói ngày hiển thị tin"
    />
  );
};

export const BuyDisplayPopup = ({ onClose, displayOptions, onAddToCart }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [selectedOption, setSelectedOption] = useState(
    // Lấy item đầu tiên k bị disabled.
    displayOptions?.find(item =>
      item.is_free ? item.used < item.max_limit : true
    )
  );

  const onUpdateCart = () => {
    if (selectedOption) {
      onAddToCart({
        ...selectedOption,
        service_id: Constant.serviceIds.display,
        service_type: getDisplayServiceType(selectedOption)
      });
      onClose();
    }
  };

  const displayPopupBody = (
    <ContentWrapper>
      <Description>
        Số ngày hiển thị đang có không đủ để mua thêm dịch vụ này
      </Description>

      <DisplayRadio
        setSelectedOption={setSelectedOption}
        selectedOption={selectedOption}
        options={displayOptions}
      />

      <DisplayButtons>
        <Button variant={ButtonVariant.outlineDarker} onClick={onClose}>
          Bỏ qua
        </Button>
        <Button variant={ButtonVariant.solidDarker} onClick={onUpdateCart}>
          Cập nhật giỏ hàng
        </Button>
      </DisplayButtons>
    </ContentWrapper>
  );

  return (
    <Popup
      open
      width={isMobile ? '336px' : '400px'}
      onClose={onClose}
      type={PopupType.center}
      isSubModal
      closeWhenClickOutside
      headerConfig={{ title: 'Ngày hiển thị không đủ' }}
      body={displayPopupBody}
      scrollBody={false}
    />
  );
};
