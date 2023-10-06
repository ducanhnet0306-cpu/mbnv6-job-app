import Modal from '@/components/common/modal';
import React from 'react';
import { ModalContent } from './style';
import { device } from '@/styles/break-points';

const ModalRemoveNotify = props => {
  const { isActive, setIsActive, itemRemove, getHiddenModalStorage } = props;

  const cancelModal = () => {
    setIsActive(false);
  };
  return (
    <Modal
      isActive={isActive}
      setIsActive={setIsActive}
      cssBody={`
          ${device.up.sm`
            max-width: 343px;
          `}
        `}
      renderContent={() => {
        return (
          <ModalContent
            isActive={isActive}
            cancelModal={cancelModal}
            getHiddenModalStorage={getHiddenModalStorage}
            itemRemove={itemRemove}
          />
        );
      }}
    />
  );
};

export default ModalRemoveNotify;
