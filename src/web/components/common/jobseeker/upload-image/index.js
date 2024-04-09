import { useEffect, useRef, useState } from 'react';
import { InputWrapper } from '../../recruit/style';
import { toast } from 'react-toastify';
import styled, { keyframes } from 'styled-components';
import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import { jobseekerServices } from '@/services';
import { UploadBase } from '../../upload-base';
import { bodyOverflow } from '@/utils/common';

export const UploadAvatarJobseeker = props => {
  const { fileUrl, reloadJobseeker, jobseeker } = props;

  const [files, setFiles] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [firstRender, setFirstRender] = useState(true);

  const file = files.length > 1 ? files[1] : files[0] || null;

  /** Effects */
  useEffect(() => {
    if (fileUrl && file?.url !== fileUrl) {
      setFiles([
        {
          url: fileUrl,
          status: Constant.upload.image.status.success,
          uploaded: true
        }
      ]);
    }
  }, [fileUrl]);

  useEffect(() => {
    if (!firstRender) {
      if (
        file &&
        !file.uploaded &&
        file.status === Constant.upload.image.status.success
      ) {
        uploadAvatar();
      }
    } else {
      setFirstRender(false);
    }
  }, [file]);

  const uploadAvatar = async () => {
    const resp = await jobseekerServices.uploadAvatar({ url: file.url });

    if (resp.success) {
      toast.success(resp.data.message);
      setFiles([{ ...file, uploaded: true }]);
      reloadJobseeker();
    } else {
      toast.error(resp.error.message);
    }
  };

  return (
    <InputWrapper>
      <UploadAvatar
        file={file}
        setFiles={setFiles}
        disableBtn={disabled}
        setDisableBtn={setDisabled}
        jobseeker={jobseeker}
        fileUrl={fileUrl}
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
  const { setFiles, file, jobseeker, fileUrl } = props;

  const uploadRef = useRef();
  const [modalCropAvatar, setModalCropAvatar] = useState(false);

  useEffect(() => {
    if (!modalCropAvatar) {
      if (uploadRef.current) {
        uploadRef.current.value = '';
      }
    }
  }, [modalCropAvatar]);

  useEffect(() => {
    if (modalCropAvatar) {
      bodyOverflow(true);

      return () => bodyOverflow(false);
    }
  }, [modalCropAvatar]);

  const recordDefinition = () => {
    if (
      jobseeker.process_state === Constant.reviewStatus.rejected ||
      jobseeker.process_state == Constant.reviewStatus.waiting
    ) {
      return false;
    } else {
      return true;
    }
  };

  const handleEditImage = (item, e) => {
    e.stopPropagation();

    if (recordDefinition()) {
      handleModalUpload();
    } else {
      const msg =
        'Vui lòng vào Sửa hồ sơ để cập nhật thông tin khi hồ sơ vi phạm hoặc đang chờ xét duyệt';
      toast.warn(msg);
    }
  };

  const handleModalUpload = () => {
    setModalCropAvatar(!modalCropAvatar);
  };

  const onClickUploadWrapper = e => {
    // Parent component này có onClick để mở form Xem hồ sơ, cần chặn onClick
    // ở popup crop/upload.
    e.stopPropagation();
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

        <div onClick={onClickUploadWrapper}>
          <UploadBase
            maxFiles={1}
            ref={uploadRef}
            wrapper={ImageUploadedBlock}
            wrapperStyle={{ display: 'none' }}
            files={file ? [file] : []}
            setFiles={setFiles}
            modalUpload={modalCropAvatar}
            handleModalUpload={handleModalUpload}
            fileUrl={fileUrl}
            allowClick={recordDefinition}
          />
        </div>
      </UploadImageWrapper>
    </>
  );
};

const ImageUploadedBlock = styled.div`
  width: 120px;
  height: 120px;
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
