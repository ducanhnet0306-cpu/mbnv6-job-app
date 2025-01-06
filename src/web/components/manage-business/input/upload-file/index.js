import React, { useState } from 'react';
import UploadContainer from './upload-container';
import UploadFiles from './files';
import { uploadService } from '@/services';
import { toast } from 'react-toastify';

const UploadFile = props => {
  const {
    item,
    data,
    errors,
    control,
    watch,
    setValue,
    setError,
    clearErrors,
    register,
    files,
    setFiles,
    setLoading,
    isEdit,
    handleDeleteMediaOrgs
  } = props;

  const [deletedFiles, setDeletedFiles] = useState([]);

  const handleRemoveFile = async file => {
    const values = watch(item.name);
    // Xóa file: trường hợp tạo mới
    if (!isEdit) {
      const params = { id: file.id };
      const { imageDeleted, messageDelete } = await handleDeleteMediaOrgs(
        params,
        false
      );
      if (imageDeleted) {
        const fileTemp = files.filter(f => f.id != file.id);
        setFiles(fileTemp);
      } else {
        messageDelete && toast.error(messageDelete);
      }
    } else {
      const fileDeletedClient = files.filter(f => f.id != file.id);
      // Check nếu file tồn tại trong attachments api trả về thì sẽ không xóa liền
      // Ngược lại sẽ xóa ngay lập tức
      const newFile = values.length > 0 && values.find(a => a.id == file.id);

      if (newFile) {
        onSetFileDeleted(file);
      } else {
        deleteMediasById(file.id);
      }
      setFiles(fileDeletedClient);
    }
  };

  const deleteMediasById = async id => {
    await uploadService.delateMediaOrgs({ id: id });
  };

  const onSetFileDeleted = file => setDeletedFiles([...deletedFiles, file]);

  return (
    <UploadContainer {...props}>
      <UploadFiles
        files={files}
        setFiles={setFiles}
        removeFile={handleRemoveFile}
        setError={setError}
        orgData={data}
        errors={errors}
        item={item}
        control={control}
        watch={watch}
        setValue={setValue}
        register={register}
        setLoading={setLoading}
      />
    </UploadContainer>
  );
};

export default UploadFile;
