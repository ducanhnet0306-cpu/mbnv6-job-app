import React from 'react';
import { ModalInputSearch } from './style';
import Popup, { PopupType } from '@/components/common/popup';

const ModalSearch = props => {
  const { isActive, setActive } = props;
  return (
    <>
      <Popup
        open={isActive}
        onClose={() => setActive(false)}
        type={PopupType.mobileFull}
        body={<ModalInputSearch {...props} />}
      />
    </>
  );
};

export default ModalSearch;
