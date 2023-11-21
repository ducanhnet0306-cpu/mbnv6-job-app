import { Constant } from '@/resources';
import { uploadAWSService } from '@/services';
import { dataURItoBlob } from '@/utils/common';
import loadImage from 'blueimp-load-image';
import { forwardRef, useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

export const UploadBase = forwardRef((props, ref) => {
  {
    const {
      maxFiles,
      wrapperStyle,
      wrapper: Wrapper,
      children,
      files,
      setFiles
    } = props;

    const maxSize = 30 * 1024 * 1024; // 30MB.

    const [updateFor, setUpdateFor] = useState(null);

    const onDrop = useCallback((acceptedFile, rejectFile) => {
      acceptedFile.forEach(file => {
        const reader = new FileReader();
        reader.onload = theFile => {
          const image = new Image();
          image.src = theFile.target.result;
          image.onload = () => {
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

    useEffect(() => {
      checkUploadFiles();
    }, [files]);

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

    return (
      <Wrapper style={wrapperStyle} {...getRootProps()}>
        {children}
        <input {...getInputProps()} ref={ref} />
      </Wrapper>
    );
  }
});

UploadBase.displayName = 'UploadBase';

UploadBase.defaultProps = {
  files: [],
  setFiles: () => void 0
};
