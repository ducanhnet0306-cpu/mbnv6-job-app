import { Button, ButtonVariant } from '@/components/common/form';
import Modal from '@/components/common/modal';
import styled from 'styled-components';

const ModalWrapper = styled.div`
  background-color: #fff;
  border-radius: 16px;
`;

const Content = styled.div`
  position: relative;
  padding: 32px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 24px;

  .close-button {
    position: absolute;
    top: 16px;
    right: 16px;
  }

  p {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  img {
    margin-bottom: 16px;
  }
`;

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const PaidInvoiceSuccessModal = ({ onClose }) => {
  return (
    <Modal
      isActive
      setIsActive={v => (v ? onClose() : () => void 0)}
      mobileFull
      cssBody={`
        max-width: 400px;
      `}
      renderContent={() => (
        <ModalWrapper>
          <Content>
            <div className="close-button">
              <CloseIcon onClick={onClose} />
            </div>

            <div>
              <img
                alt="Paid invoice success"
                src="/images/paid-invoice-success.png"
              />

              <p>
                Thanh toán hoá đơn thành công <br /> Cảm ơn bạn đã mua dịch vụ
              </p>
            </div>

            <Button variant={ButtonVariant.solidBlue} onClick={onClose}>
              Quay lại hồ sơ
            </Button>
          </Content>
        </ModalWrapper>
      )}
    />
  );
};
