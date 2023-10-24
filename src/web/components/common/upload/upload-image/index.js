import React from 'react';
import { useDropzone } from 'react-dropzone';
import { IconCamera, UploadWrapper } from './style';

const UploadImage = React.forwardRef((props, ref) => {
  const { onDrop, maxFiles, maxSize, sizeMin } = props;
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': [], 'image/gif': [], 'image/png': [] },
    maxFiles: maxFiles,
    maxSize: maxSize,
    noDrag: true
  });

  return (
    <>
      <UploadWrapper sizeMin={sizeMin} {...getRootProps()}>
        <input {...getInputProps()} ref={ref} />
        <IconCamera />
      </UploadWrapper>
    </>
  );
});

UploadImage.displayName = 'UploadImage';

export default UploadImage;
