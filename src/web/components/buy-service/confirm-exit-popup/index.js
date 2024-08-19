import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

const Content = styled.div`
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const WarningText = styled.p`
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  color: #000;
  text-align: center;

  ${device.down.md`
    text-align: left;
  `}
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const ConfirmExitPopup = ({ onClose, onConfirmExit }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const body = (
    <Content>
      <WarningText>
        Giỏ hàng sẽ không được lưu lại nếu bạn thoát trang.
      </WarningText>
      <ButtonWrapper>
        <Button onClick={onClose} variant={ButtonVariant.outlineDarker}>
          Ở lại
        </Button>
        <Button onClick={onConfirmExit} variant={ButtonVariant.solidDarker}>
          Thoát
        </Button>
      </ButtonWrapper>
    </Content>
  );

  return (
    <Popup
      open
      scrollBody
      width={isMobile ? '336px' : '480px'}
      onClose={onClose}
      type={PopupType.center}
      pinMarginTop="94px"
      closeWhenClickOutside={false}
      zIndex={1400} // Đè lên các popup khác.
      headerConfig={{ title: 'Bạn chắc chắn muốn thoát?' }}
      body={body}
    />
  );
};

export default ConfirmExitPopup;
