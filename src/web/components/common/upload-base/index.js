import { Constant } from '@/resources';
import { uploadAWSService } from '@/services';
import { dataURItoBlob } from '@/utils/common';
import loadImage from 'blueimp-load-image';
import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { useDropzone } from 'react-dropzone';
import Popup, { PopupType } from '../popup';
import { useAppContext } from '@/context';
import { Button, ButtonVariant } from '../form';
import { Cropper } from 'react-cropper';
import { WrapCropImage, WrapperButton } from './style';
import 'cropperjs/dist/cropper.css';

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
      fileUrl,
      recordDefinition
    } = props;
    const {
      state: {
        common: { isMobile }
      }
    } = useAppContext();

    const maxSize = 30 * 1024 * 1024; // 30MB.

    const [updateFor, setUpdateFor] = useState(null);

    const cropperRef = useRef(null);
    const [imageUpload, setImageUpload] = useState(null);

    useEffect(() => {
      if (!modalUpload) {
        setImageUpload(null);
      }
    }, [modalUpload]);

    const onCrop = () => {
      const cropper = cropperRef.current?.cropper
        .getCroppedCanvas({ width: 300, height: 300 })
        .toDataURL();

      setFiles([
        {
          file: cropper,
          url: '',
          status: Constant.upload.image.status.waiting
        }
      ]);
    };

    const onDrop = useCallback((acceptedFile, rejectFile) => {
      acceptedFile.forEach(file => {
        const reader = new FileReader();
        reader.onload = theFile => {
          const image = new Image();
          image.src = theFile.target.result;
          image.onload = () => {
            setImageUpload(reader.result);
            loadImage(
              reader.result,
              function (img) {
                setFiles(prev => [
                  ...prev,
                  {
                    file: img.toDataURL(),
                    url: '',
                    status: Constant.upload.image.status.waiting
                  }
                ]);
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

    const { getRootProps, getInputProps } = useDropzone({
      onDrop,
      accept: { 'image/jpeg': [], 'image/gif': [], 'image/png': [] },
      maxFiles: maxFiles,
      maxSize: maxSize,
      noDrag: true,
      multiple: maxFiles > 1
    });

    const checkUploadFiles = async () => {
      clearTimeout(updateFor);
      setUpdateFor(
        setTimeout(() => {
          const hasFileNotUpload = files.some(
            f => f.status === Constant.upload.image.status.waiting
          );

          if (hasFileNotUpload) {
            const fileTemp = [...files];
            fileTemp.forEach(async (value, index) => {
              if (value.status == Constant.upload.image.status.waiting) {
                const imgBlob = dataURItoBlob(value.file);
                await uploadAWS(imgBlob, index, fileTemp);
              }
            });
            setFiles(fileTemp);
          }
        }, [3000])
      );
    };

    const uploadAWS = async (fileImage, index, filesUpdate) => {
      if (fileImage) {
        updateFileStatus(index, Constant.upload.image.status.start);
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
      setFiles([
        {
          url: fileUrl,
          status: Constant.upload.image.status.success,
          uploaded: true
        }
      ]);
      handleModalUpload();
    };

    const rotateClick = () => {
      cropperRef.current?.cropper.rotate(90);
    };

    const handleSaveUpload = () => {
      if (typeof cropperRef.current?.cropper !== 'undefined') {
        checkUploadFiles();
        handleModalUpload();
      }
    };

    const handleUpload = () => {
      if (recordDefinition()) {
        ref.current?.click();
      } else {
        const msg =
          'Vui lòng vào Sửa hồ sơ để cập nhật thông tin khi hồ sơ vi phạm hoặc đang chờ xét duyệt';
        toast.warn(msg);
      }
    };

    const renderCropImage = useMemo(() => {
      return (
        <>
          {imageUpload && (
            <WrapCropImage>
              <Cropper
                src={imageUpload}
                ref={cropperRef}
                style={{ width: '100%' }}
                zoomTo={0}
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
    }, [imageUpload, files]);

    const renderFooterModal = useMemo(() => {
      return (
        <>
          {imageUpload ? (
            <WrapperButton>
              <Button variant={ButtonVariant.outline} onClick={rotateClick}>
                <img alt="" src="/icons/lineal-primary.svg" />
                <span>Xoay hình</span>
              </Button>
              <Button
                variant={ButtonVariant.solidBlue}
                onClick={handleSaveUpload}
              >
                <span>Lưu</span>
              </Button>
            </WrapperButton>
          ) : (
            <Button variant={ButtonVariant.solidBlue} onClick={handleUpload}>
              <span>Tải ảnh lên</span>
            </Button>
          )}
        </>
      );
    }, [imageUpload, files]);

    return (
      <>
        <Wrapper style={wrapperStyle}>{children}</Wrapper>

        <div {...getRootProps()}>
          <input {...getInputProps()} ref={ref} />
        </div>

        {modalUpload && (
          <>
            <Popup
              headerConfig={{
                title: 'Chọn ảnh đại diện',
                hasBack: false,
                onBack: closeModal,
                hasClose: true
              }}
              isSubModal
              onClose={closeModal}
              type={PopupType.center}
              open
              width={'450px'}
              scrollBody={true}
              body={renderCropImage}
              footer={renderFooterModal}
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
  recordDefinition: () => true
};
