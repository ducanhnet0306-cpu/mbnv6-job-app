import { useState } from 'react';
import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import EmailContent from './email-content';

const EmailPopup = ({ open, onClose, self, onSubmit }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <Popup
      open={open}
      width="480px"
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      closeWhenClickOutside={false}
      body={<EmailContent onSubmit={onSubmit} onClose={onClose} />}
    />
  );
};

export default EmailPopup;
