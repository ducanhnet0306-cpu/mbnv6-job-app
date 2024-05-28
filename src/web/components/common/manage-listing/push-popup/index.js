import styled from 'styled-components';
import PopupPushAuto from './push-auto';
import PopupDescribe from './push-now';
import { Button, ButtonVariant } from '../../form';

const NotEnoughMoneyWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 16px;
  align-items: center;
  justify-content: center;

  .title-not-enough {
    font-family: Arial;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  .content-not-enough {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;
    text-align: center;
  }
`;

const CloseButton = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  cursor: pointer;
`;

export const NotEnoughMoney = ({ onClose, handleOtherPayment }) => {
  return (
    <NotEnoughMoneyWrapper>
      <CloseButton onClick={onClose}>
        <img src="/icons/x-button.svg" alt="close" width={24} height={24} />
      </CloseButton>

      <span className="title-not-enough">Tài khoản không đủ để thanh toán</span>
      <span className="content-not-enough">
        Bạn cần nạp tiền để tiếp tục thanh toán mua lượt đẩy tin
      </span>
      <Button variant={ButtonVariant.solidBlue} onClick={handleOtherPayment}>
        Thanh toán phương thức khác
      </Button>
    </NotEnoughMoneyWrapper>
  );
};

export { PopupPushAuto, PopupDescribe };
