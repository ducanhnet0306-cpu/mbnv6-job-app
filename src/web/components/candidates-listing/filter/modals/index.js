import React from 'react';
import { ModalFilter } from './style';
import Modal from '@/components/common/modal';

const ModalCandidatesFilter = props => {
  const { isActive, setIsActive } = props;
  return (
    <Modal
      isActive={isActive}
      setIsActive={setIsActive}
      mobileFull={true}
      cssBody={`
        max-width: 522px;
      `}
      alignCenter={true}
      renderContent={() => {
        return <ModalFilter {...props} />;
      }}
    />
  );
};

export default ModalCandidatesFilter;
