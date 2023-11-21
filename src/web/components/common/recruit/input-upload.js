import { Constant } from '@/resources';
import React, {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState
} from 'react';
import { ReactSortable } from 'react-sortablejs';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import {
  ImageUploaded,
  InputWrapper,
  SatisfiedRequired,
  UploadImage
} from './style';
import loadImage from 'blueimp-load-image';
import { dataURItoBlob } from '@/utils/common';
import { uploadAWSService } from '@/services';
import { useWatch } from 'react-hook-form';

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

export const InputUpload = props => {
  const { item, setValue, control } = props;

  const [file, setFile] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [firstRender, setFirstRender] = useState(true);

  const value = useWatch({ name: item.name, control }) || '';

  /** Effects */

  useEffect(() => {
    if (value && file?.url !== value) {
      setFile({ url: value, status: Constant.upload.image.status.success });
    }
  }, [value]);

  useEffect(() => {
    if (!firstRender) {
      if (file && file.status === Constant.upload.image.status.success) {
        setValue(item.name, file.url || '');
      } else if (!file) {
        setValue(item.name, '');
      }
    } else {
      setFirstRender(false);
    }
  }, [file]);

  return (
    <InputWrapper>
      <UploadAvatar
        file={file}
        setFile={setFile}
        label={item.label}
        disableBtn={disabled}
        setDisableBtn={setDisabled}
      />

      {item.satisfiedRequired && <SatisfiedRequired />}
    </InputWrapper>
  );
};

const UploadAvatar = props => {
  const { label, setFile, file, disableBtn, setDisableBtn } = props;

  const maxSize = 30 * 1024 * 1024;

  const [updateFor, setUpdateFor] = useState(null);
  const uploadRef = useRef();

  //** Effects */
  useEffect(() => {
    checkingFileChange();
  }, [file]);

  //** Functions */
  const onDrop = useCallback((acceptedFile, rejectFile) => {
    acceptedFile.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = theFile => {
        const image = new Image();
        image.src = theFile.target.result;
        image.onload = () => {
          loadImage(
            reader.result,
            function (img) {
              setFile({
                file: img.toDataURL(),
                url: '',
                status: Constant.upload.image.status.waiting
              });
            },
            { maxWidth: 800, maxHeight: 800, canvas: true }
          );
        };
      };

      reader.readAsDataURL(file);
    });

    if (rejectFile.length > 0) {
      let listFileLarge = rejectFile.filter(
        item => item.errors[0].code == 'file-too-large'
      );
      listFileLarge.forEach(ele => {
        toast.error(`Ảnh ${ele.file.name} đã vượt quá 30MB`);
      });

      let manyFile = rejectFile.some(
        item => item.errors[0].code == 'too-many-file'
      );
      if (manyFile) {
        toast.error(`Đã vượt quá 30 ảnh`);
      }
    }
  });

  const handleRemoveImage = e => {
    e.stopPropagation();
    setFile(null);
  };

  const handleEditImage = (item, e) => {
    e.stopPropagation();

    uploadRef.current?.click();
  };

  const updateFileStatus = status => {
    setFile({ ...file, status });
  };

  const uploadSuccess = data => {
    setDisableBtn(false);
    setFile({
      url: data.url,
      status: Constant.upload.image.status.success,
      rotateNumber: 0
    });
  };

  const uploadAWS = async fileImage => {
    if (fileImage) {
      updateFileStatus(Constant.upload.image.status.start);
      const formData = new FormData();
      formData.append('file', fileImage);
      const resp = await uploadAWSService.uploadAvatar(formData);
      if (resp.success && resp.data.success) {
        uploadSuccess(resp.data);
      } else {
        updateFileStatus(Constant.upload.image.status.error);
        setDisableBtn(false);
      }
    }
  };

  const checkingFileChange = async () => {
    clearTimeout(updateFor);
    setUpdateFor(
      setTimeout(async () => {
        if (file && file.status == Constant.upload.image.status.waiting) {
          setDisableBtn(true);
          const imgBlob = dataURItoBlob(file.file);
          await uploadAWS(imgBlob);
        }
      }, [3000])
    );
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

        <UploadImage
          onDrop={onDrop}
          maxFiles={1}
          maxSize={maxSize}
          sizeMin={false}
          title="Tải ảnh lên"
          hidden={!!file}
          ref={uploadRef}
        />
      </UploadImageWrapper>
    </>
  );
};
