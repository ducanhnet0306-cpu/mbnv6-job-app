import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import React from 'react';
import { ButtonAction, ExitPageWrapper } from '../style';

const ExitPage = () => {
  const onClose = () => {};

  return (
    <Popup
      open
      closeWhenClickOutside={false}
      width="400px"
      headerConfig={{ title: 'Bạn chắc chắn muốn thoát?' }}
      onClose={onClose}
      type={PopupType.center}
      body={
        <ExitPageWrapper>
          <span>Giỏ hàng sẽ không được lưu lại nếu bạn thoát trang</span>

          <ButtonAction>
            <Button variant={ButtonVariant.outlineDarker}>Ở lại</Button>
            <Button variant={ButtonVariant.solidDarker}>Thoát</Button>
          </ButtonAction>
        </ExitPageWrapper>
      }
    />
  );
};

export default ExitPage;
