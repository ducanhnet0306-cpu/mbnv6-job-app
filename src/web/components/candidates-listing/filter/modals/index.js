import React from 'react';
import { ModalFilter } from './style';
import Modal from '@/components/common/modal';

const ModalCandidatesFilter = props => {
  const { isActive, setIsActive, isActiveSubModal, setActiveSubModal } = props;
  return (
    <Modal
      isActive={isActive}
      setIsActive={setIsActive}
      isActiveSubModal={isActiveSubModal}
      setActiveSubModal={setActiveSubModal}
      mobileFull={true}
      cssBody={`
        max-width: 522px;
      `}
      renderContent={() => {
        return <ModalFilter {...props} />;
      }}
    />
  );
};

export default ModalCandidatesFilter;
