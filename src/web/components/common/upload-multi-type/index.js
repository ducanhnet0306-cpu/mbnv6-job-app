import { Constant } from '@/resources';
import { mediaServices, uploadAWSService } from '@/services';
import { dataURItoBlob } from '@/utils/common';
import loadImage from 'blueimp-load-image';
import { forwardRef, useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';

const UploadMultiType = forwardRef((props, ref) => {
  {
    const { maxFiles, files, setFiles, acceptFile, size, setError } = props;

    const maxSize = size * 1024 * 1024; // 10MB.

    const [updateFor, setUpdateFor] = useState(null);
    const [fileName, setFileName] = useState('');
    // Sử dụng state key để bắt buộc re-render lại component để chạy onDrop
    const [key, setKey] = useState(0);

    const onDrop = useCallback((acceptedFile, rejectFile) => {
      acceptedFile.forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
          setFiles(prev => {
            return [
              ...prev,
              {
                file: reader.result,
                url: '',
                status: Constant.upload.image.status.waiting
              }
            ];
          });
          setFileName(file.name);
          setKey(prev => prev + 1);
        };

        reader.readAsDataURL(file);
      });

      if (rejectFile.length > 0) {
        //Xử lý file quá dung lượng
        let listFileLarge = rejectFile.filter(
          item => item.errors[0].code == 'file-too-large'
        );
        listFileLarge.forEach(ele => {
          setError(`File ${ele.file.name} đã vượt quá ${size}MB`);
        });

        //Xử lý upload quá số lượng file
        let manyFile = rejectFile.some(
          item => item.errors[0].code == 'too-many-file'
        );
        if (manyFile) {
          setError(`Vui lòng tải lên tối đa ${maxFiles} file`);
        }

        //Xử lý upload file không đúng định dạng
        let fileInvalidType = rejectFile.filter(
          item => item.error[0].code == 'file-invalid-type'
        );
        if (fileInvalidType.length > 0) {
          setError(
            `Không đúng định dạng. Vui lòng tải lên giấy tờ là pdf, jpeg, png`
          );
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
          uploadMedias(resp.data, index, filesUpdate);
        } else {
          updateFileStatus(index, Constant.upload.image.status.error);
        }
      }
    };

    const uploadMedias = async (data, index, filesUpdate) => {
      const resp = await mediaServices.postMedia({
        ...data,
        refer_type_id: 1,
        media_type: 1
      });
      if (resp.success) {
        filesUpdate[index] = {
          id: resp.data.id,
          url: resp.data.url,
          thumb_url: resp.data.thumb_url,
          status: Constant.upload.image.status.success,
          rotateNumber: 0,
          fileName: fileName
        };
        setFiles([...filesUpdate]);
      } else {
        updateFileStatus(index, Constant.upload.image.status.error);
        toast.error(resp.error.message);
      }
    };

    const updateFileStatus = (index, status) => {
      let fileTemp = [...files];
      if (fileTemp[index]) {
        fileTemp[index].status = status;
        setFiles(fileTemp);
      }
    };

    return (
      <div {...getRootProps()} key={key}>
        <input {...getInputProps()} ref={ref} />
      </div>
    );
  }
});

UploadMultiType.displayName = 'UploadMultiType';

UploadMultiType.defaultProps = {
  files: [],
  setFiles: () => void 0,
  acceptFile: {},
  setError: () => void 0
};

export default UploadMultiType;
