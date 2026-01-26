import { Constant } from '@/resources';
import {
  ButtonRemove,
  IconError,
  ImageUploadBlock,
  ProgressBarWrapper,
  ProgressBar,
  ButtonEdit,
  ButtonMove,
  BgrNote
} from './style';

const ImageUpload = props => {
  const { data, removeImage, editImage, disableBtn, showFirst } = props;
  const status =
    data.id > 0 ? Constant.upload.image.status.success : data.status;

  return (
    <ImageUploadBlock status={status}>
      <ButtonMove className="image-ondrag" />
      {!disableBtn && <ButtonRemove onClick={e => removeImage(data, e)} />}
      {(() => {
        if (status == Constant.upload.image.status.error) {
          return (
            <>
              <IconError />
              <p>Lỗi tải ảnh</p>
            </>
          );
        } else if (
          status == Constant.upload.image.status.waiting ||
          !data.url
        ) {
          return (
            <ProgressBarWrapper>
              <ProgressBar></ProgressBar>
            </ProgressBarWrapper>
          );
        } else {
          return (
            <>
              <ButtonEdit onClick={e => editImage(data, e)} />
              <img src={data.url} alt="" className="image-ondrag" />
            </>
          );
        }
      })()}
      {showFirst && <BgrNote>Ảnh bìa</BgrNote>}
    </ImageUploadBlock>
  );
};

export default ImageUpload;
