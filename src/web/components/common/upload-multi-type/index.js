import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { uploadService } from '@/services';
import { dataURItoBlob } from '@/utils/common';
import { forwardRef, useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';

const UploadMultiType = forwardRef((props, ref) => {
  {
    const {
      maxFiles,
      files,
      setFiles,
      acceptFile,
      size,
      setError,
      orgData = {}
    } = props;

    const {
      state: {
        user: { self }
      }
    } = useAppContext();

    const maxSize = size * 1024 * 1024; // 10MB
    // Sử dụng state key để bắt buộc re-render lại component để chạy onDrop
    // https://github.com/Shopify/polaris/issues/425
    const [key, setKey] = useState(0);

    const onDrop = useCallback((acceptedFile, rejectedFiles) => {
      if (files.length + acceptedFile.length > maxFiles) {
        setError(`Vui lòng tải lên tối đa ${maxFiles} file`);
        return;
      }

      // Xử lý từng file một cách tuần tự
      for (const file of acceptedFile) {
        try {
          const reader = new FileReader();
          reader.onload = () => {
            setFiles(prev => {
              return [
                ...prev,
                {
                  file: reader.result,
                  url: '',
                  status: Constant.upload.image.status.waiting,
                  title: file.name
                }
              ];
            });
            setKey(prev => prev + 1);
            setError('');
          };

          reader.readAsDataURL(file);
        } catch (error) {
          console.error(`Error reading file ${file.name}:`, error);
          setError(`Lỗi khi đọc file ${file.name}`);
        }
      }
      // Xử lý rejected files
      if (rejectedFiles.length > 0) {
        rejectedFiles.forEach(file => {
          if (file.errors[0].code === 'file-too-large') {
            setError(prev =>
              prev
                ? `${prev}\nFile ${file.file.name} đã vượt quá ${size}MB`
                : `File ${file.file.name} đã vượt quá ${size}MB`
            );
          } else if (file.errors[0].code === 'file-invalid-type') {
            setError(
              `Không đúng định dạng. Vui lòng tải lên giấy tờ là pdf, jpeg, png`
            );
          } else if (file.errors[0].code === 'too-many-files') {
            setError(`Vui lòng tải lên tối đa ${maxFiles} file`);
          }
        });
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
      let exts = [];
      const notUploadIndex = [];
      const notUploadFiles = [];

      files.forEach((f, index) => {
        if (f.status === Constant.upload.image.status.waiting) {
          notUploadIndex.push(index);
          notUploadFiles.push(f);
        }
      });

      const hasFileNotUpload = files.some(
        f => f.status === Constant.upload.image.status.waiting
      );
      if (hasFileNotUpload) {
        notUploadFiles.forEach(file => {
          if (file.status == Constant.upload.image.status.waiting) {
            const ext = file.title.split('.').pop();
            exts.push(ext);
          }
        });

        const respMedias = await uploadService.mediasRequest({ exts: exts });
        if (respMedias.success) {
          notUploadFiles.forEach(async (value, index) => {
            if (value.status == Constant.upload.image.status.waiting) {
              const imgBlob = dataURItoBlob(value.file);
              await uploadAWS(
                imgBlob,
                index,
                files,
                respMedias.data.items,
                notUploadIndex
              );
            }
          });
          setFiles(files);
        } else {
          toast.error('Lỗi upload file');
        }
      }
    };

    const uploadAWS = async (
      fileImage,
      index,
      filesUpdate,
      mediasItems,
      notUploadIndex
    ) => {
      const originIndex = notUploadIndex[index];
      if (fileImage) {
        updateFileStatus(originIndex, Constant.upload.image.status.start);
        const formData = new FormData();
        formData.append('file', fileImage);

        const resp = await uploadService.uploadOrgs(
          mediasItems[index],
          formData
        );
        if (resp.success && resp.data.success) {
          uploadMedias(resp.data, originIndex, filesUpdate);
        } else {
          updateFileStatus(originIndex, Constant.upload.image.status.error);
          setError(
            `File ${filesUpdate[originIndex].title} upload không thành công!`
          );
        }
      }
    };

    const uploadMedias = async (data, index, filesUpdate) => {
      const resp = await uploadService.postMediaOrgs({
        ...data,
        refer_type: Constant.refer_type.attachments,
        org_id: orgData.org?.org_id,
        title: filesUpdate[index].title,
        recruiter_id: self.id
      });
      if (resp.success) {
        filesUpdate[index] = {
          ...filesUpdate[index],
          id: resp.data.id,
          url: resp.data.url,
          status: Constant.upload.image.status.success
        };
        setFiles([...filesUpdate]);
      } else {
        updateFileStatus(index, Constant.upload.image.status.error);
        toast.error('Lỗi upload file');
      }
    };

    const updateFileStatus = (index, status) => {
      let fileTemp = [...files];
      if (fileTemp[index]) {
        fileTemp[index].status = status;
        const removeFileError = fileTemp.filter(
          file => file.status !== Constant.upload.image.status.error
        );
        setFiles(removeFileError);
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
