import Modal from '@/components/common/modal';
import React from 'react';
import { ModalLocationFilter } from '../style';

const ModalCandidateLocation = props => {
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
        return <ModalLocationFilter {...props} />;
      }}
    />
  );
};

export default ModalCandidateLocation;
