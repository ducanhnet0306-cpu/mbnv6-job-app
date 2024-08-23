import { Modal } from 'components/common';
import { device } from 'styles/break-points';
import { ModalContent } from './style';

const ModalEditImage = props => {
  const { isActive, setIsActive, imageEdit, setImageEdit, files, setFiles } =
    props;
  if (!imageEdit.url) {
    return <></>;
  }
  return (
    <Modal
      isVisible={isActive}
      isShowButtonClose={true}
      onClose={() => {
        setIsActive(false);
      }}
      cssBody={`
          ${device.down.sm`
            max-width: 320px;
          `}
          max-width: 800px;
        `}
      renderContent={() => {
        return (
          <ModalContent
            isActive={isActive}
            imageEdit={imageEdit}
            setImageEdit={setImageEdit}
            files={files}
            setFiles={setFiles}
            setIsActive={setIsActive}
          />
        );
      }}
    />
  );
};

export default ModalEditImage;
