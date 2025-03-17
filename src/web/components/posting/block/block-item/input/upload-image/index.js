import { useDropzone } from 'react-dropzone';
import { UploadImageWrapper, IconCamera, IconAdd } from './style';

const UploadImage = props => {
  const {
    sizeMin,
    maxFile,
    maxSize,
    onDrop,
    filesLength,
    disableBtn,
    showRequiredUpload
  } = props;

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': [],
      'image/png': [],
      'image/gif': []
    },
    maxFiles: filesLength < maxFile ? maxFile - filesLength : maxFile,
    maxSize: maxSize,
    noDrag: true
  });

  return (
    <>
      <UploadImageWrapper
        sizeMin={sizeMin}
        disableBtn={disableBtn}
        isError={showRequiredUpload}
        {...getRootProps()}
      >
        <input {...getInputProps()} />
        {sizeMin ? (
          <IconAdd />
        ) : (
          <>
            <IconCamera isError={showRequiredUpload} />
            <span>Tải ảnh lên</span>
          </>
        )}
      </UploadImageWrapper>
    </>
  );
};

export default UploadImage;
