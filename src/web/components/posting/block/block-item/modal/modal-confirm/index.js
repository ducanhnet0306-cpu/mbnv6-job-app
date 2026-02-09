import { Modal } from 'components/common';
import { device } from '@/styles/break-points';
import { ModalContent, Title } from './style';

const ModalConfirm = ({ isActive, setIsActive, handleNextStep }) => {
  return (
    <Modal
      isVisible={isActive}
      isShowButtonClose={true}
      onClose={() => {
        setIsActive(false);
      }}
      cssBody={`
        ${device.down.sm`
          max-width: 343px;
        `}
        max-width: 378px;
      `}
      renderHeader={() => {
        return <Title />;
      }}
      renderContent={() => {
        return (
          <ModalContent
            setIsActive={setIsActive}
            handleNextStep={handleNextStep}
          />
        );
      }}
    />
  );
};

export default ModalConfirm;
