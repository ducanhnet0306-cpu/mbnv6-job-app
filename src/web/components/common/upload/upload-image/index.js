import React from 'react';
import { useDropzone } from 'react-dropzone';
import { IconCamera, UploadWrapper } from './style';

const UploadImage = props => {
  const { onDrop, maxFiles, maxSize } = props;
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: 'image/jpeg, image/gif, image/png',
    maxFiles: maxFiles,
    maxSize: maxSize,
    noDrag: true
  });

  return (
    <>
      <UploadWrapper {...getRootProps()}>
        <input {...getInputProps()} />
        <IconCamera />
      </UploadWrapper>
    </>
  );
};

export default UploadImage;
