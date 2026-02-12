import dynamic from 'next/dynamic';
import { Constant } from '@/resources';
import { uploadAWSService } from '@/services';
import { dataURItoBlob } from '@/utils/common';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react';
import { useDropzone } from 'react-dropzone';
import { PopupType } from '../popup';
import { Button } from '../form';
import { Cropper } from 'react-cropper';
import 'cropperjs/dist/cropper.css';

const Popup = dynamic(() => import('../popup'), {
  ssr: false
});

import styled from 'styled-components';
import { useAppContext } from '@/context';

const WrapCropImage = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 20px;

  .cropper-crop-box,
  .cropper-view-box {
    border-radius: 50%;
  }

  .cropper-view-box {
    box-shadow: 0 0 0 1px #39f;
    outline: 0;
  }

  .cropper-face {
    background-color: inherit !important;
  }

  .cropper-dashed,
  .cropper-point.point-se,
  .cropper-point.point-sw,
  .cropper-point.point-nw,
  .cropper-point.point-ne,
  .cropper-line {
    display: none !important;
  }

  .cropper-view-box {
    outline: inherit !important;
  }
`;

const WrapperButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2;
  gap: 2%;
  width: 100%;
  padding: 2%;
  padding-bottom: 0;
`;

const EditContent = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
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

const maxSize = 30 * 1024 * 1024; // 30MB.

export const UploadBase = forwardRef((props, ref) => {
  {
    const {
      maxFiles,
      wrapperStyle,
      wrapper: Wrapper,
      children,
      files,
      setFiles,
      modalUpload,
      handleModalUpload,
      allowClick,
      isEdit,
      editContent,
      handleEditImage,
      dropzoneRef
    } = props;

    const {
      state: {
        common: { isMobile }
      }
    } = useAppContext();

    const cropperRef = useRef(null);
    const [imageUpload, setImageUpload] = useState(null);

    const [cropped, setCropped] = useState(null);

    const [scrollBodyToMiddle, setScrollBodyToMiddle] = useState(false);

    useEffect(() => {
      if (!modalUpload) {
        setImageUpload(null);
        setScrollBodyToMiddle(false);
      }
    }, [modalUpload]);

    useEffect(() => {
      if (imageUpload && !scrollBodyToMiddle) {
        setScrollBodyToMiddle(true);
      }
    }, [imageUpload, scrollBodyToMiddle]);

    const onCrop = () => {
      const cropper = cropperRef.current?.cropper
        .getCroppedCanvas({ width: 300, height: 300 })
        .toDataURL();

      setCropped(cropper);
    };

    const onDrop = useCallback((acceptedFile, rejectFile) => {
      acceptedFile.forEach(file => {
        const reader = new FileReader();
        reader.onload = theFile => {
          const image = new Image();
          image.src = theFile.target.result;
          image.onload = () => {
            setImageUpload(reader.result);
            handleModalUpload();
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

    const { getRootProps, getInputProps, open } = useDropzone({
      onDrop,
      accept: { 'image/jpeg': [], 'image/gif': [], 'image/png': [] },
      maxFiles: maxFiles,
      maxSize: maxSize,
      noDrag: true,
      multiple: maxFiles > 1,
      noKeyboard: true,
      noClick: isEdit && handleEditImage ? true : false
    });

    const uploadAWS = async (fileImage, index, filesUpdate) => {
      if (fileImage) {
        const formData = new FormData();
        formData.append('file', fileImage);
        const resp = await uploadAWSService.uploadAvatar(formData);
        if (resp.success && resp.data.success) {
          uploadSuccess(resp.data, index, filesUpdate);
        } else {
          updateFileStatus(index, Constant.upload.image.status.error);
        }
      }
    };

    useImperativeHandle(
      dropzoneRef,
      () => {
        return {
          openUpload() {
            open();
          }
        };
      },
      [dropzoneRef, open]
    );

    const uploadSuccess = (data, index, filesUpdate) => {
      filesUpdate[index] = {
        url: data.url,
        status: Constant.upload.image.status.success,
        rotateNumber: 0
      };
      setFiles([...filesUpdate]);
    };

    const updateFileStatus = (index, status) => {
      let fileTemp = [...files];
      if (fileTemp[index]) {
        fileTemp[index].status = status;
        setFiles(fileTemp);
      }
    };

    const closeModal = () => {
      const uploadedFiles = files.filter(
        f => f.url || f.status === Constant.upload.image.status.success
      );
      setFiles(uploadedFiles);
      handleModalUpload();
    };

    const rotateClick = () => {
      cropperRef.current?.cropper.rotate(90);
    };

    const handleSaveUpload = async () => {
      handleModalUpload();

      if (cropped) {
        const temp = [
          ...files,
          {
            file: cropped,
            url: '',
            status: Constant.upload.image.status.waiting
          }
        ];
        setFiles(temp);
        const imgBlob = dataURItoBlob(cropped);
        await uploadAWS(imgBlob, temp.length - 1, temp);
      }
    };

    const handleUpload = () => {
      if (allowClick()) {
        ref.current?.click();
      }
    };

    const cropContent = (
      <>
        {imageUpload && (
          <WrapCropImage>
            <Cropper
              src={imageUpload}
              ref={cropperRef}
              style={{ width: '100%' }}
              initialAspectRatio={1}
              viewMode={1}
              background={false}
              checkOrientation={false}
              responsive={true}
              crop={onCrop}
              autoCropArea={1}
              center={false}
              guides={true}
              cropBoxMovable={false}
              cropBoxResizable={false}
              dragMode="move"
            />
          </WrapCropImage>
        )}
      </>
    );

    const cropFooter = (
      <>
        {imageUpload ? (
          <WrapperButton>
            <Button variant={'outline'} onClick={rotateClick}>
              <img alt="" src="/icons/lineal-primary.svg" />
              <span>Xoay hình</span>
            </Button>
            <Button variant={'solidBlue'} onClick={handleSaveUpload}>
              <span>Lưu</span>
            </Button>
          </WrapperButton>
        ) : (
          <Button variant={'solidBlue'} onClick={handleUpload}>
            <span>Tải ảnh lên</span>
          </Button>
        )}
      </>
    );

    return (
      <>
        <Wrapper
          style={wrapperStyle}
          {...getRootProps({ className: 'dropzone' })}
          ref={dropzoneRef}
        >
          {children}

          {files?.length > 0 && isEdit ? (
            <EditContent>
              <input {...getInputProps()} />
              {editContent ? (
                <>{editContent}</>
              ) : (
                <EditButton onClick={e => handleEditImage(e, open)}>
                  <img
                    alt=""
                    src="/icons/camera-fill-black.svg"
                    width={16}
                    height={16}
                  />
                </EditButton>
              )}
            </EditContent>
          ) : (
            <input {...getInputProps()} />
          )}
        </Wrapper>

        {modalUpload && (
          <>
            <Popup
              headerConfig={{
                title: 'Chọn ảnh đại diện',
                hasBack: false,
                onBack: closeModal,
                hasClose: true
              }}
              isSubModal={true}
              onClose={closeModal}
              type={PopupType.center}
              open
              width="450px"
              height={isMobile && '550px'}
              scrollBody={true}
              body={cropContent}
              footer={cropFooter}
              scrollConfig={{ scrollable: scrollBodyToMiddle, offset: 210 }}
              subBackdrop={true}
              zIndex={1002}
            />
          </>
        )}
      </>
    );
  }
});

UploadBase.displayName = 'UploadBase';

UploadBase.defaultProps = {
  files: [],
  setFiles: () => void 0,
  handleModalUpload: () => void 0,
  allowClick: () => true,
  isEdit: false,
  editContent: null,
  handleEditImage: null,
  dropzoneRef: null
};
