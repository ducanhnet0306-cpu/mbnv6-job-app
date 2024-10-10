import { Button, ButtonVariant } from '@/components/common/form';
import UploadMultiType from '@/components/common/upload-multi-type';
import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { FileItemWrapper, UploadFilesWrapper } from '../style';

const acceptFile = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpeg'],
  'image/png': ['.png']
};

const UploadFiles = ({ files, setFiles, removeFile }) => {
  const uploadRef = useRef();

  const handleOpenUpload = () => {
    uploadRef.current.click();
  };

  return (
    <>
      <UploadFilesWrapper>
        {files.length > 0 &&
          files.map(file => (
            <FileItemWrapper>
              <span className="name">{file.fileName}</span>
              <Image
                src="/icons/20/close-icon.svg"
                alt="remove"
                width={20}
                height={20}
                onClick={() => removeFile(file)}
              />
            </FileItemWrapper>
          ))}
        {files.length < 5 && (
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
        files={files}
        setFiles={setFiles}
        ref={uploadRef}
        acceptFile={acceptFile}
      />
    </>
  );
};

export default UploadFiles;
