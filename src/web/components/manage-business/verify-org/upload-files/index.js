import { Button, ButtonVariant } from '@/components/common/form';
import UploadMultiType from '@/components/common/upload-multi-type';
import Image from 'next/image';
import React, { Fragment, useRef } from 'react';
import { FileItemWrapper, Spinner, UploadFilesWrapper } from '../style';
import { Constant } from '@/resources';

const acceptFile = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpeg'],
  'image/png': ['.png']
};

const UploadFiles = ({ files, setFiles, removeFile, setError, orgData }) => {
  const uploadRef = useRef();

  const handleOpenUpload = () => {
    uploadRef.current.click();
    setError('');
  };

  /**
   * Điều kiện hiển thị button Tải lên
   *  + số file hiện tại phải < 5
   *  + trạng thái của giấy phép phải khác Đang chờ duyệt và Đã được duyệt (license_status != 1 và 2)
   */
  const isCanUpload = () => {
    if (
      orgData.license_status != Constant.verify_status_ids.waiting_approved &&
      orgData.license_status != Constant.verify_status_ids.approved
    ) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <>
      <UploadFilesWrapper>
        {files.length > 0 &&
          files.map(file => (
            <Fragment key={file.id}>
              {file.status !== Constant.upload.image.status.success ? (
                <Spinner>
                  <div className="block-spinner"></div>
                </Spinner>
              ) : (
                <FileItemWrapper>
                  <span className="name">{file.title}</span>
                  {isCanUpload() && (
                    <Image
                      src="/icons/20/close-icon.svg"
                      alt="remove"
                      width={20}
                      height={20}
                      onClick={() => removeFile(file)}
                    />
                  )}
                </FileItemWrapper>
              )}
            </Fragment>
          ))}
        {files.length < 5 && isCanUpload() && (
          <Button
            variant={ButtonVariant.outline}
            onClick={handleOpenUpload}
            style={{ width: '97px', height: '32px' }}
          >
            <Image
              src="/icons/20/upload-icon.svg"
              width={20}
              height={20}
              alt="upload icon"
            />
            <span>Tải lên</span>
          </Button>
        )}
      </UploadFilesWrapper>

      <UploadMultiType
        maxFiles={5}
        size={4}
        files={files}
        setFiles={setFiles}
        ref={uploadRef}
        acceptFile={acceptFile}
        setError={setError}
        orgData={orgData}
      />
    </>
  );
};

export default UploadFiles;
