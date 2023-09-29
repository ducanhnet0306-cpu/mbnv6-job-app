import { Constant } from '@/resources';
import React from 'react';
import {
  ButtonEdit,
  ButtonMove,
  ButtonRemove,
  IconError,
  ImageUploadedBlock,
  ProgressBar,
  ProgressBarWrapper
} from './style';

const ImageUploaded = props => {
  const { data, removeImage, editImage, disableBtn } = props;
  const status = data.id ? Constant.upload.image.status.success : data.status;

  return (
    <ImageUploadedBlock status={status}>
      {/* <ButtonMove className="image-ondrag" /> */}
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
    </ImageUploadedBlock>
  );
};

export default ImageUploaded;
