import { SplitLine } from '@/components/common';
import {
  Button,
  ButtonVariant,
  InputText,
  PhoneInput
} from '@/components/common/form';
import Modal from '@/components/common/modal';
import { useState } from 'react';
import styled from 'styled-components';

const CloseButton = styled.button`
  background: url('/icons/x-button.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

const BackButton = styled.button`
  background: url('/icons/chevron-left.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;

  visibility: ${props => (props.show ? 'show' : 'hidden')};
`;

const HeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  margin-bottom: 16px;

  h2 {
    font-weight: 700;
    line-height: 27px;
    font-size: 18px;
  }
`;

const ModalHeader = ({ onClose, title, showBack, onBack }) => {
  return (
    <>
      <HeaderWrapper>
        <BackButton show={showBack} onClick={onBack} />
        <h2>{title}</h2>
        <CloseButton onClick={onClose} />
      </HeaderWrapper>

      <SplitLine
        heightDesktop={1}
        heightMobile={1}
        bgrcolor="var(--cement-lighter)"
      />
    </>
  );
};

const AddPhoneWrapper = styled.div`
  border-radius: 16px;
  padding: 16px 0 24px;
`;

const ModalContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 24px;
  padding: 0 16px;

  p {
    font-size: 14px;
    text-align: center;
    line-height: 21px;
  }
`;

const AddPhoneContent = ({ onClose }) => {
  const [phone, setPhone] = useState('');

  return (
    <AddPhoneWrapper>
      <ModalHeader onClose={onClose} title="Thêm số điện thoại" />

      <ModalContent>
        <p>
          Cần xác thực số điện thoại để có thể ứng tuyển và nhận thêm gợi ý các
          việc làm phù hợp mỗi ngày
        </p>

        <PhoneInput
          value={phone}
          onChange={v => setPhone(v)}
          label="Nhập số điện thoại liên hệ"
        />

        <Button variant={ButtonVariant.solidBlue}>Lấy mã xác thực</Button>
      </ModalContent>
    </AddPhoneWrapper>
  );
};

const AddPhone = ({ open, onClose }) => {
  return (
    <Modal
      isActive={open}
      setActive={onClose}
      mobileFull
      cssBody={`
        max-width: 400px;
      `}
      renderContent={() => <AddPhoneContent />}
    />
  );
};

export default AddPhone;
