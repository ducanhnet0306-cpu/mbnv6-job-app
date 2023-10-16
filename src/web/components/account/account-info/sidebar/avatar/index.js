import { Resources } from 'resources';
// import ModalAvatar from '../modal-avatar';
import { DivImgCropped } from './style';

export const Avatar = props => {
  const { dataImage, uploadAvatar, isActive, setIsActive, spinner } = props;
  const imgDefault = `/images/avatar-default.png`;
  return (
    <>
      <DivImgCropped>
        <img src={dataImage ? dataImage : imgDefault} alt="" />
      </DivImgCropped>
      {/* <ModalAvatar
        isActive={isActive}
        setIsActive={setIsActive}
        uploadAvatar={uploadAvatar}
        spinner={spinner}
      /> */}
    </>
  );
};

export default Avatar;
