import { Button, ButtonVariant } from '@/components/common/form';
import UploadMultiType from '@/components/common/upload-multi-type';
import Image from 'next/image';
import React, { useRef, useState } from 'react';

const UploadFiles = ({ files, setFiles }) => {
  const uploadRef = useRef();

  const handleOpenUpload = () => {
    uploadRef.current.click();
  };

  return (
    <>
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

      <UploadMultiType
        maxFiles={5}
        files={files}
        setFiles={setFiles}
        ref={uploadRef}
      />
    </>
  );
};

export default UploadFiles;
