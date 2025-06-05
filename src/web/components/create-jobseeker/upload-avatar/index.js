import { forwardRef, useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import ImageUploaded from './image-uploaded';
import { UploadBase } from '@/components/common/upload-base';
import { device } from '@/styles/break-points';
import { Constant } from '@/resources';
import { useWatch } from 'react-hook-form';

const UploadImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0px 24px 0;
  position: relative;
  align-items: center;
  ${device.down.lg`
    width: 100%
  `}
`;

const Label = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
`;

const Tips = styled.div`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

const ImageWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  padding-top: 8px;

  > div {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    padding-top: 8px;
    justify-content: center;
  }

  ${device.down.md`
    margin-left: 4px;
  `}

  ${props =>
    props?.hasFile &&
    `
    width: 108px;
  `}
`;

const UploadWrapper = ({ hasFile }) => styled.div`
  height: 148px;
  width: 100%;
  border: 1px solid #ecedef;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;

  ${hasFile &&
  `  width: 108px;
    height: 108px;
     border: none;
     background-color: transparent;
   
    `}
`;

const IconCamera = styled.div`
  width: 100px;
  height: 100px;
  background: url('/images/camera.png') no-repeat center;
`;

const Action = styled.div`
  padding: 4px;
  background-color: var(--state-white);
  width: 24px;
  height: 24px;
  border-radius: 50%;

  img {
    cursor: pointer;
  }
`;

const EditButton = styled(Action)`
  position: absolute;
  cursor: pointer;
  bottom: 6px;
  right: 6px;
  z-index: 2;
`;

export const UploadAvatar = forwardRef((props, ref) => {
  const {
    label,
    name,
    tip,
    setValue,
    control,
    handleModalUpload,
    modalCropAvatar
  } = props;

  const [files, setFiles] = useState([]);

  const value = useWatch({ name, control }) || '';

  const file = files.length > 1 ? files[1] : files[0] || null;

  useEffect(() => {
    if (!modalCropAvatar) {
      if (ref.current) {
        ref.current.value = '';
      }
    }
  }, [modalCropAvatar]);

  useEffect(() => {
    if (
      file &&
      file.status === Constant.upload.image.status.success &&
      file.url === ''
    ) {
      setFiles([]);
    }
  }, [modalCropAvatar]);

  useEffect(() => {
    if (value && file?.url !== value) {
      setFiles([{ url: value, status: Constant.upload.image.status.success }]);
    }
  }, [value]);

  useEffect(() => {
    if (file && file.status === Constant.upload.image.status.success) {
      setValue(name, file.url || '');
    } else if (!file) {
      setValue(name, '');
    }
  }, [file]);

  const handleRemoveImage = async (item, e) => {
    e.stopPropagation();
    setFiles(currentFile => currentFile.filter(file => file != item));
  };

  const handleEditImage = (item, e) => {
    e.stopPropagation();
    handleModalUpload();
  };

  const disableBtn = files.some(
    f => f.status === Constant.upload.image.status.waiting
  );

  const getStyled = useMemo(
    () => (file ? { position: 'absolute', bottom: '24px' } : {}),
    [file]
  );

  return (
    <UploadImageWrapper>
      {label && <Label>{label}</Label>}
      {tip && <Tips>{tip}</Tips>}

      {file && (
        <ImageWrapper hasFile={file ? true : false}>
          <div>
            <ImageUploaded
              data={file}
              removeImage={handleRemoveImage}
              disableBtn={disableBtn}
            />
          </div>
        </ImageWrapper>
      )}

      <UploadBase
        maxFiles={1}
        ref={ref}
        wrapper={UploadWrapper({ hasFile: file ? true : false })}
        files={files}
        wrapperStyle={getStyled}
        setFiles={setFiles}
        modalUpload={modalCropAvatar}
        handleModalUpload={handleModalUpload}
        fileUrl={value}
        isEdit={true}
        editContent={
          <EditButton>
            <img alt="" src="/icons/edit-icon.svg" width={16} height={16} />
          </EditButton>
        }
      >
        {!file && <IconCamera />}
      </UploadBase>
    </UploadImageWrapper>
  );
});

UploadAvatar.displayName = 'UploadAvatar';
