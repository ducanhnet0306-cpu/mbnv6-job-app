import React from 'react';
import Popup, { PopupType } from '../../popup';
import { Button, ButtonVariant } from '../../form';
import { WarningWrapper } from '../style';

const PopupWarningStatus = ({ setOpenWarning, onEdit }) => {
  return (
    <Popup
      type={PopupType.center}
      open
      width="344px"
      closeWhenClickOutside
      onClose={() => setOpenWarning(false)}
      body={
        <WarningWrapper>
          <button className="close-btn" onClick={() => setOpenWarning(false)} />
          <p>
            Hồ sơ vi phạm sẽ không thể bật trạng thái tìm việc, vui lòng chỉnh
            sửa hồ sơ
          </p>
          <Button
            variant={ButtonVariant.solidBlue}
            onClick={() => {
              setOpenWarning(false);
              onEdit();
            }}
          >
            Sửa hồ sơ
          </Button>
        </WarningWrapper>
      }
    />
  );
};

export default PopupWarningStatus;
