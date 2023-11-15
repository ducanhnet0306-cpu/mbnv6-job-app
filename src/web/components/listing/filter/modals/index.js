import Modal from '@/components/common/modal';
import React from 'react';
import { InputType } from './style';
import { useAppContext } from '@/context';

const ModalMain = props => {
  const {
    isActive,
    setActive,
    isActiveSubModal,
    setActiveSubModal,
    cssWrapper
  } = props;

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  return (
    <Modal
      isActive={isActive}
      setActive={setActive}
      isActiveSubModal={isActiveSubModal}
      setActiveSubModal={setActiveSubModal}
      mobileFull={true}
      cssBody={`
        max-width: 522px;
      `}
      cssWrapper={cssWrapper}
      alignCenter={isMobile ? false : true}
      renderContent={() => {
        return <InputType {...props} />;
      }}
    />
  );
};

export default ModalMain;
