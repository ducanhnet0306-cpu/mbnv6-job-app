import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

const Content = styled.div`
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 32px;

  .image-wrapper {
    display: flex;
    justify-content: center;

    > img {
      width: 249px;
      height: 240px;
    }
  }

  ${device.down.md`
    gap: 16px;
  `}
`;

const WarningText = styled.p`
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  color: #000;
`;

const ExpiredServicePopup = ({ onClose, onReSelectQuantity }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <Content>
      <div className="image-wrapper">
        <img
          alt="expired-service"
          src="/images/buy-service/expired-service.png"
        />
      </div>
      <WarningText>
        Có dịch vụ vượt quá thời hạn để mua. Vui lòng chọn lại để tiếp tục thanh
        toán.
      </WarningText>

      <Button onClick={onReSelectQuantity} variant={ButtonVariant.solidDarker}>
        Chọn lại
      </Button>
    </Content>
  );

  return (
    <Popup
      open
      scrollBody
      width={isMobile ? '336px' : '400px'}
      onClose={onClose}
      type={PopupType.center}
      pinMarginTop="94px"
      closeWhenClickOutside={false}
      zIndex={1400} // Đè lên các popup khác.
      headerConfig={{ title: 'Ngày hiển thị không đủ' }}
      body={body}
    />
  );
};

export default ExpiredServicePopup;
