import Modal from '@/components/common/modal';
import React from 'react';
import { ModalInputSearch } from './style';

const ModalSearch = props => {
  const { isActive, setActive } = props;
  return (
    <>
      <Modal
        isActive={isActive}
        setActive={setActive}
        cssBody={`
        max-width: 522px; 
      `}
        mobileFull={true}
        renderContent={() => {
          return <ModalInputSearch {...props} />;
        }}
      />
    </>
  );
};

export default ModalSearch;
