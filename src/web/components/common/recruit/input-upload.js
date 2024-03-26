import { Constant } from '@/resources';
import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { ImageUploaded, InputWrapper, SatisfiedRequired } from './style';
import { useWatch } from 'react-hook-form';
import { UploadBase } from '../upload-base';

const UploadImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${device.down.lg`
    width: 100%
  `}
`;

const ImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;

  > div {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
  }

  ${device.down.md`
    margin-left: 4px;
  `}
`;

const Label = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
`;

const UploadWrapper = styled.div`
  width: 109px;
  height: 109px;
  border: 1px dashed #ffc7ad;
  border-radius: 8px;
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fff1eb;

  p {
    font-size: 12px;
    font-weight: 700;
    line-height: 16px;
    color: #ff9362;
  }
`;

const IconCamera = styled.div`
  width: 48px;
  height: 48px;
  background: url('/images/camera-fill-orange.png') no-repeat center;
`;

export const InputUpload = props => {
  const { item, setValue, control, watch, initialValue, jobseeker } = props;

  const [files, setFiles] = useState([]);
  const [firstRender, setFirstRender] = useState(true);

  const value = useWatch({ name: item.name, control }) || '';
  // Chỉ cho upload 1 hình, trường hợp 2 hình là chỉnh sửa avatar (upload mới).
  const file = files.length > 1 ? files[1] : files[0] || null;

  /** Effects */
  useEffect(() => {
    if (value && file?.url !== value) {
      setFiles([{ url: value, status: Constant.upload.image.status.success }]);
    }
  }, [value]);

  useEffect(() => {
    if (!firstRender) {
      if (file && file.status === Constant.upload.image.status.success) {
        setValue(item.name, file.url || '', {
          shouldDirty: initialValue !== file.url
        });
      } else if (!file) {
        setValue(item.name, '', {
          shouldDirty: initialValue?.length > 0
        });
      }
    } else {
      setFirstRender(false);
    }
  }, [file]);

  return (
    <InputWrapper>
      <UploadAvatar
        file={file}
        setFiles={setFiles}
        label={item.label}
        fileUrl={value}
        jobseeker={jobseeker}
      />

      {!watch(item.name) && item.satisfiedRequired && <SatisfiedRequired />}
    </InputWrapper>
  );
};

const UploadAvatar = props => {
  const { label, file, setFiles, fileUrl, jobseeker } = props;

  const disableBtn = file?.status === Constant.upload.image.status.waiting;

  const uploadRef = useRef();

  const handleRemoveImage = e => {
    e.stopPropagation();
    setFiles([]);
  };

  const [modalCropImage, setModalCropImage] = useState(false);

  useEffect(() => {
    if (
      file &&
      file.status === Constant.upload.image.status.success &&
      file.url === ''
    ) {
      setFiles([]);
    }
  }, [modalCropImage]);

  useEffect(() => {
    if (!modalCropImage) {
      if (uploadRef.current) {
        uploadRef.current.value = '';
      }
    }
  }, [modalCropImage]);

  const recordDefinition = () => {
    if (
      jobseeker?.process_state === Constant.reviewStatus.rejected ||
      jobseeker?.process_state == Constant.reviewStatus.waiting
    ) {
      return false;
    } else {
      return true;
    }
  };

  const handleEditImage = (item, e) => {
    e.stopPropagation();
    handleModalUpload();
  };

  const handleModalUpload = () => {
    setModalCropImage(!modalCropImage);
  };

  return (
    <>
      <UploadImageWrapper>
        {label && <Label>{label}</Label>}
        {file && (
          <ImageWrapper>
            <div>
              <ImageUploaded
                data={file}
                editImage={handleEditImage}
                removeImage={handleRemoveImage}
                disableBtn={disableBtn}
              />
            </div>
          </ImageWrapper>
        )}

        <UploadBase
          maxFiles={1}
          ref={uploadRef}
          wrapper={UploadWrapper}
          wrapperStyle={{ display: file ? 'none' : 'flex' }}
          files={file ? [file] : []}
          setFiles={setFiles}
          modalUpload={modalCropImage}
          handleModalUpload={handleModalUpload}
          fileUrl={fileUrl}
          recordDefinition={recordDefinition}
        >
          <IconCamera onClick={handleModalUpload} />
          <p>Tải ảnh lên</p>
        </UploadBase>
      </UploadImageWrapper>
    </>
  );
};
