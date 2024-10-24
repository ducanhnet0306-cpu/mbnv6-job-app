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
                  {orgData.license_status !=
                    Constant.verify_status_ids.waiting_approved && (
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
        {/**
         * Điều kiện hiển thị button Tải lên
         *  + số file hiện tại phải < 5
         *  + trạng thái của giấy phép phải khác Đang chờ duyệt (license_status != 1)
         */}
        {files.length < 5 &&
          orgData.license_status !=
            Constant.verify_status_ids.waiting_approved && (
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
        size={10}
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
