import React, { useEffect } from 'react';
import { Content, ContentModal, Logo, WrapperButton } from './style';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { bodyOverflow } from '@/utils/common';

const ModalWarningVerify = ({ setModalWarning, modalWarning }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  useEffect(() => {
    bodyOverflow(modalWarning);
    return () => bodyOverflow(false);
  }, [modalWarning]);

  const handleClose = () => {
    setModalWarning(false);
  };

  const ModalContent = () => {
    return (
      <>
        <ContentModal>
          <Logo>
            <div className="logo"></div>
          </Logo>

          <Content>
            Bạn cần cung cấp thông tin xác minh bạn thuộc doanh nghiệp trên để
            có thể chỉnh sửa.
          </Content>

          <WrapperButton>
            <button onClick={handleClose}>Đã hiểu</button>
          </WrapperButton>
        </ContentModal>
      </>
    );
  };

  return (
    <Popup
      open={modalWarning}
      onClose={handleClose}
      scrollBody={false}
      type={PopupType.center}
      width={isMobile ? '95%' : '480px'}
      closeWhenClickOutside={false}
      onScrollBody={false}
      isSubModal
      headerConfig={{
        title: 'Cần xác thực doanh nghiệp'
      }}
      body={ModalContent()}
      footerStyle={{ padding: '12px 12px 16px' }}
    />
  );
};

export default ModalWarningVerify;
