import { ModalContent } from './style';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';

const ModalEditImage = props => {
  const { isActive, setIsActive, imageEdit, setImageEdit, files, setFiles } =
    props;

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  if (!imageEdit.url) {
    return <></>;
  }
  return (
    <Popup
      open={isActive}
      isShowButtonClose={true}
      scrollBody={false}
      type={PopupType.center}
      onClose={() => {
        setIsActive(false);
      }}
      width={isMobile ? '350px' : '850px'}
      height="490px"
      body={
        <ModalContent
          isActive={isActive}
          imageEdit={imageEdit}
          setImageEdit={setImageEdit}
          files={files}
          setFiles={setFiles}
          setIsActive={setIsActive}
        />
      }
    />
  );
};

export default ModalEditImage;
