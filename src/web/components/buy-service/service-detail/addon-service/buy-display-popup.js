import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import styled from 'styled-components';
import DisplayDropdown from '../../common/display-dropdown';
import { useState } from 'react';
import { Constant } from '@/resources';

const ContentWrapper = styled.div`
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Description = styled.div`
  font-weight: 400;
  line-height: 21px;
  color: #000;
`;

const DropdownWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  > .content {
    .label {
      font-weight: 700;
      line-height: 21px;
      color: #000;
    }

    .remaining-days {
      font-size: 12px;
      line-height: 18px;
      color: #000;

      > .bold {
        font-weight: 700;
      }
    }
  }

  > .dropdown {
    width: 107px;
    height: 40px;
  }
`;

const DisplayButtons = styled.div`
  margin-top: 16px;
  display: flex;
  gap: 16px;
`;

export const BuyDisplayPopup = ({
  remainingDisplayDays,
  onClose,
  selectedPrice,
  displayOptions,
  onAddToCart
}) => {
  const minQuantity = Math.abs(
    remainingDisplayDays - (selectedPrice?.quantity || 0)
  );
  console.log('minQuantity :>> ', minQuantity);
  const [selectedOption, setSelectedOption] = useState(
    displayOptions?.find(item =>
      item.is_free
        ? item.used < item.max_limit && item.quantity >= minQuantity
        : item.quantity >= minQuantity
    )
  );

  const onUpdateCart = () => {
    if (selectedOption) {
      onAddToCart({
        ...selectedOption,
        service_id: Constant.serviceIds.display
      });
      onClose();
    }
  };

  const displayPopupBody = (
    <ContentWrapper>
      <Description>
        Bạn cần mua thêm ngày hiển thị để có thể thêm gói dịch vụ add-on này.
      </Description>
      <DropdownWrapper>
        <div className="content">
          <div className="label">Hiển thị tin</div>
          <div className="remaining-days">
            Số ngày hiển thị đang có:{' '}
            <span className="bold">{remainingDisplayDays} ngày</span>
          </div>
        </div>

        <div className="dropdown">
          <DisplayDropdown
            options={displayOptions}
            onChange={setSelectedOption}
            value={selectedOption}
            minValue={minQuantity}
          />
        </div>
      </DropdownWrapper>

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
      width="400px"
      onClose={onClose}
      type={PopupType.center}
      isSubModal
      closeWhenClickOutside={false}
      headerConfig={{ title: 'Không đủ ngày hiển thị' }}
      body={displayPopupBody}
      scrollBody={false}
    />
  );
};
