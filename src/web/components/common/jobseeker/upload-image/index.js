import { useCallback, useEffect, useRef, useState } from 'react';
import { useWatch } from 'react-hook-form';
import { InputWrapper, UploadImage } from '../../recruit/style';
import loadImage from 'blueimp-load-image';
import { toast } from 'react-toastify';
import styled, { keyframes } from 'styled-components';
import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import { dataURItoBlob } from '@/utils/common';
import { jobseekerServices, uploadAWSService } from '@/services';

export const UploadAvatarJobseeker = props => {
  const { setValue, fileUrl } = props;

  const [file, setFile] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [firstRender, setFirstRender] = useState(true);

  /** Effects */
  useEffect(() => {
    if (fileUrl && file?.url !== fileUrl) {
      setFile({ url: fileUrl, status: Constant.upload.image.status.success });
    }
  }, [fileUrl]);

  useEffect(() => {
    if (!firstRender) {
      if (file && file.status === Constant.upload.image.status.success) {
        // setValue('avatar', file.url || '');
      } else if (!file) {
        // setValue('avatar', '');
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
        disableBtn={disabled}
        setDisableBtn={setDisabled}
      />
    </InputWrapper>
  );
};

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
`;

const UploadAvatar = props => {
  const { setFile, file, disableBtn, setDisableBtn } = props;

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

  const handleEditImage = (item, e) => {
    e.stopPropagation();

    uploadRef.current?.click();
  };

  const updateFileStatus = status => {
    setFile({ ...file, status });
  };

  const uploadSuccess = async data => {
    setDisableBtn(false);
    setFile({
      url: data.url,
      status: Constant.upload.image.status.success,
      rotateNumber: 0
    });

    // await jobseekerServices.uploadAvatar({ url: data.url });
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
        {file && (
          <ImageWrapper>
            <div>
              <ImageUploaded data={file} editImage={handleEditImage} />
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

const ImageUploadedBlock = styled.div`
  width: 108px;
  height: 108px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
  z-index: 1;
  background-color: ${props =>
    props.status == Constant.upload.image.status.error
      ? 'rgba(237, 111, 103, 0.2)'
      : 'var(--lightest)'};

  ${props =>
    props.status == Constant.upload.image.status.success
      ? 'border: none;'
      : `border: 1px solid var(${
          props.status == Constant.upload.image.status.error
            ? '--state-negative'
            : '--light'
        });`}

  p {
    color: var(--state-negative);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${device.down.md`
    width: 80px;
    height: 80px;
  `}
`;

const IconError = styled.div`
  height: 20px;
  width: 20px;
  background: url('/icons/error-icon.svg') no-repeat center;
`;

const fillBar = keyframes`
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
`;

const ProgressBar = styled.div`
  width: 50%;
  height: 6px;
  border-radius: 3px;
  background-color: var(--default);
  animation: ${fillBar} 3s infinite;
`;

const ProgressBarWrapper = styled.div`
  width: 76px;
  border-radius: 3px;
  background-color: var(--state-base);
`;

const EditButton = styled.div`
  position: absolute;
  bottom: 4px;
  right: 2px;
  z-index: 2;
  background-color: #ffffff;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  padding: 3px;
  cursor: pointer;
  box-shadow: 0px 1px 4px 0px #00000033;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ImageUploaded = ({ data, editImage }) => {
  const status = data.id ? Constant.upload.image.status.success : data.status;

  return (
    <ImageUploadedBlock status={status}>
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
              <ProgressBar />
            </ProgressBarWrapper>
          );
        } else {
          return (
            <>
              <EditButton onClick={e => editImage(data, e)}>
                <img
                  alt=""
                  src="/icons/camera-fill-black.svg"
                  width={16}
                  height={16}
                />
              </EditButton>
              <img src={data.url} alt="" className="image-ondrag" />
            </>
          );
        }
      })()}
    </ImageUploadedBlock>
  );
};
