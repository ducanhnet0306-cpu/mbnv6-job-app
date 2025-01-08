import React from 'react';
import UploadContainer from './upload-container';
import UploadFiles from './files';
import { toast } from 'react-toastify';
import { inputs } from '../../create';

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
    handleDeleteMediaOrgs,
    deletedFiles,
    setDeletedFiles
  } = props;

  const handleRemoveFile = async file => {
    const fileId = file.id;

    const updateFiles = () => {
      const fileTemp = files.filter(f => f.id !== fileId);
      setFiles(fileTemp);
    };

    const params = { id: fileId };
    // Case tạo mới
    if (!isEdit) {
      const { imageDeleted, messageDelete } = await handleDeleteMediaOrgs(
        params,
        false
      );
      if (imageDeleted) {
        updateFiles();
      } else {
        messageDelete && toast.error(messageDelete);
      }
    } else {
      const dataAttachments = data?.[inputs.attachments] || [];
      const fileFormAttachment =
        dataAttachments.length > 0 && dataAttachments.find(a => a.id == fileId);

      if (fileFormAttachment) {
        updateFiles();
        onSetFileDeleted(file);
      } else {
        // Case chỉnh sửa không có trong attachments
        const { imageDeleted, messageDelete } = await handleDeleteMediaOrgs(
          params,
          false
        );
        if (imageDeleted) {
          updateFiles();
        } else {
          messageDelete && toast.error(messageDelete);
        }
      }
    }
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
