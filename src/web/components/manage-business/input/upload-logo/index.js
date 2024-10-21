import React from 'react';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  ButtonRemove,
  ContentImage,
  UploadImageWrapper,
  Wrapper
} from './styled';
import { resizeLogoBusiness } from '@/utils/logo-resize';
import { mediaServices, uploadAWSService } from '@/services';
import { dataURItoBlob } from '@/utils/common';

const maxSize = 10485760; // 10MB

const UploadLogoBusiness = props => {
  const { item, setValue, setDisableSubmit, watch } = props;

  const [imageSrc, setImageSrc] = useState(watch(item.name) ?? '');
  const [disableBtn, setDisableBtn] = useState(false);

  const onDrop = useCallback((acceptedFile, rejectFile) => {
    acceptedFile.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = theFile => {
        const image = new Image();
        image.src = theFile.target.result;
        image.onload = () => {
          resizeLogoBusiness(image, index, uploadAWS);
          setDisableBtn(true);
          setDisableSubmit(true);
        };
      };
      reader.readAsDataURL(file);
    });
    if (rejectFile.length > 0) {
      let listFileLarge = rejectFile.filter(
        item => item.errors[0].code == 'file-too-large'
      );
      listFileLarge.forEach(element => {
        toast.error(`Ảnh ${element.file.name} đã vượt quá 10MB.`);
      });
      let isManyFile = rejectFile.some(
        item => item.errors[0].code == 'too-many-files'
      );
      if (isManyFile) {
        toast.error('Chỉ được upload một ảnh');
      }
    }
  }, []);

  const uploadAWS = async fileImage => {
    const imgBlob = dataURItoBlob(fileImage.file);
    if (imgBlob) {
      const formData = new FormData();
      formData.append('file', imgBlob);
      const res = await uploadAWSService.uploadImg(formData);
      if (res.success) {
        await uploadMedias(res.data);
      } else {
        setDisableBtn(false);
        toast.error(res.error.message);
      }
    }
  };

  const uploadMedias = async data => {
    setDisableBtn(true);
    const resp = await mediaServices.postMedia({
      ...data,
      refer_type_id: 1,
      media_type: 1
    });
    if (resp.success) {
      setImageSrc(resp.data.url);
      setValue(item.name, resp.data.url);
      setDisableBtn(false);
      setDisableSubmit(false);
    } else {
      setDisableBtn(false);
      toast.error(resp.error.message);
      setDisableSubmit(false);
    }
  };

  const handelRemoveImage = () => {
    setImageSrc('');
    setValue(item.name, '');
  };

  return (
    <Wrapper>
      <h3 className="label">{item.label}</h3>
      <ContentImage>
        {imageSrc == '' ? (
          <UploadImage
            maxFile={1}
            maxSize={maxSize}
            onDrop={onDrop}
            disableBtn={disableBtn}
          />
        ) : (
          <>
            <div className="logo-wrapper">
              <img src={imageSrc} alt="" />
              <ButtonRemove type="button" onClick={handelRemoveImage} />
            </div>
          </>
        )}
        <span className="description">{`Chấp nhận định jpeg, png và dung lượng <10mb `}</span>
      </ContentImage>
    </Wrapper>
  );
};

export default UploadLogoBusiness;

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
      'image/png': ['.png'],
      'image/jpeg': ['.jpeg']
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

        <span className="icon" />
        <span className="title">Tải lên</span>
      </UploadImageWrapper>
    </>
  );
};
