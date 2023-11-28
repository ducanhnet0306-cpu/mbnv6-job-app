import React from 'react';
import { ModalContent } from './style';
import Popup, { PopupType } from '../../popup';

const ModalRemoveNotify = props => {
  const { isActive, setIsActive, itemRemove, getHiddenModalStorage, onReload } =
    props;

  const cancelModal = () => {
    setIsActive(false);
  };
  return (
    <Popup
      type={PopupType.center}
      open={isActive}
      onClose={() => setIsActive(false)}
      width="343px"
      body={
        <ModalContent
          isActive={isActive}
          cancelModal={cancelModal}
          getHiddenModalStorage={getHiddenModalStorage}
          itemRemove={itemRemove}
          onReload={onReload}
        />
      }
    />
  );
};

export default ModalRemoveNotify;
