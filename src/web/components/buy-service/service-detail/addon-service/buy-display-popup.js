import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import styled from 'styled-components';
import DisplayDropdown from '../../common/display-dropdown';
import { useRef, useState } from 'react';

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
  displayOptions
}) => {
  const minValue = remainingDisplayDays + (selectedPrice?.quantity || 0);
  const [selectedOption, setSelectedOption] = useState(
    displayOptions?.find(item =>
      item.is_free
        ? item.used < item.max_limit && item.quantity >= minValue
        : item.quantity >= minValue
    )
  );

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
            minValue={remainingDisplayDays + (selectedPrice?.quantity || 0)}
          />
        </div>
      </DropdownWrapper>

      <DisplayButtons>
        <Button variant={ButtonVariant.outlineDarker}>Bỏ qua</Button>
        <Button variant={ButtonVariant.solidDarker}>Cập nhật giỏ hàng</Button>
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
      closeWhenClickOutside
      headerConfig={{ title: 'Không đủ ngày hiển thị' }}
      body={displayPopupBody}
      scrollBody={false}
    />
  );
};
