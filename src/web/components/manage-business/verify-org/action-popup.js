import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import React from 'react';
import styled from 'styled-components';

const FooterWrapper = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  margin-top: 24px;
  margin-bottom: 16px;
`;

const PopupWrapper = styled.div`
  .modal-content {
    margin: 0 12px;
  }
`;

const ActionPopup = ({ title, body, titleButton, open, onClose, onAction }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const handleAction = () => {
    onAction();
    onClose();
  };
  return (
    <PopupWrapper>
      <Popup
        open={open}
        onClose={onClose}
        width="480px"
        headerConfig={{ title: title }}
        type={PopupType.center}
        body={body}
        footerStyle={{
          borderTop: 'none',
          padding: '0',
          justifyContent: 'center'
        }}
        footer={
          <FooterWrapper>
            <Button
              style={{ width: isMobile ? '304px' : '248px', height: '40px' }}
              variant={ButtonVariant.solidDarker}
              onClick={handleAction}
            >
              {titleButton}
            </Button>
            <Button
              style={{ width: isMobile ? '304px' : '248px', height: '40px' }}
              variant={ButtonVariant.ghost}
              onClick={onClose}
            >
              Quay lại
            </Button>
          </FooterWrapper>
        }
      />
    </PopupWrapper>
  );
};

export default ActionPopup;
