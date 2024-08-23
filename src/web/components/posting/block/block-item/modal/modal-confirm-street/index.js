import { Modal } from 'components/common';
import { device } from 'styles/break-points';
import { ModalContent, TitleModal } from './style';
import Popup, { PopupType } from '@/components/common/popup';

const ModalConfirmStreet = props => {
  const { isActive, setIsActive, streetName, addMoreStreet } = props;

  const cancelModal = () => {
    setIsActive(false);
  };

  return (
    // <Modal
    //   isVisible={isActive}
    //   isShowButtonClose={true}
    //   onClose={() => {
    //     setIsActive(false);
    //   }}
    //   cssBody={`
    //     ${device.up.sm`
    //       max-width: 376px;
    //     `}
    //   `}
    //   renderHeader={() => {
    //     return <TitleModal />;
    //   }}
    //   renderContent={() => {
    //     return (
    //       <ModalContent
    //         cancelModal={cancelModal}
    //         streetName={streetName}
    //         addMoreStreet={addMoreStreet}
    //         isActive={isActive}
    //       />
    //     );
    //   }}
    // />

    <Popup
      open={isActive}
      onClose={() => {
        setIsActive(false);
      }}
      // scrollBody={false}
      type={PopupType.subModal}
      closeWhenClickOutside={false}
      // isSubModal={isSubModal}
      width="376px"
      headerConfig={{ title: 'Xác nhận' }}
      isSubModal
      body={() => (
        <ModalContent
          cancelModal={cancelModal}
          streetName={streetName}
          addMoreStreet={addMoreStreet}
          isActive={isActive}
        />
      )}
    />
  );
};

export default ModalConfirmStreet;
