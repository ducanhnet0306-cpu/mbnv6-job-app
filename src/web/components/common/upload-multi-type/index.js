import { Constant } from '@/resources';
import { uploadAWSService } from '@/services';
import { dataURItoBlob } from '@/utils/common';
import loadImage from 'blueimp-load-image';
import { forwardRef, useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';

const UploadMultiType = forwardRef((props, ref) => {
  {
    const { maxFiles, files, setFiles, acceptFile } = props;

    const maxSize = 10 * 1024 * 1024; // 10MB.

    const [updateFor, setUpdateFor] = useState(null);
    const [fileName, setFileName] = useState('');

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
                setFileName(file.name);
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
          toast.error(`Ảnh ${ele.file.name} đã vượt quá 10MB`);
        });

        let manyFile = rejectFile.some(
          item => item.errors[0].code == 'too-many-file'
        );
        if (manyFile) {
          toast.error(`Đã vượt quá ${maxFiles} file`);
        }
      }
    });

    const { getRootProps, getInputProps } = useDropzone({
      onDrop,
      accept: acceptFile,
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
      console.log('filesUpdate: ', filesUpdate);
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
        rotateNumber: 0,
        fileName: fileName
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
      <div {...getRootProps()}>
        <input {...getInputProps()} ref={ref} />
      </div>
    );
  }
});

UploadMultiType.displayName = 'UploadMultiType';

UploadMultiType.defaultProps = {
  files: [],
  setFiles: () => void 0
};

export default UploadMultiType;
