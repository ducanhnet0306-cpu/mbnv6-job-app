import React, { useEffect } from 'react';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  ButtonRemove,
  ContentImage,
  UploadImageWrapper,
  Wrapper
} from './styled';
import { resizeUploadOrgs } from '@/utils/logo-resize';
import { dataURItoBlob } from '@/utils/common';
import { Constant } from '@/resources';
import { uploadService } from '@/services';
import { toast } from 'react-toastify';

const maxSize = 5242880; // 5MB

const UploadLogoBusiness = props => {
  const {
    item,
    setValue,
    setDisableSubmit,
    watch,
    handleDeleteMediaOrgs,
    isEdit,
    data,
    imageSrc,
    setImageSrc
  } = props;

  const [disableBtn, setDisableBtn] = useState(false);
  const [imageData, setImageData] = useState({});

  const onDrop = useCallback((acceptedFile, rejectFile) => {
    acceptedFile.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = theFile => {
        const image = new Image();
        image.src = theFile.target.result;
        image.onload = () => {
          const { type } = acceptedFile[0];
          setStatusButtons(true);
          mediasRequest(type, image, index);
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
    const header = fileImage.items[0];
    const imgBlob = dataURItoBlob(fileImage.file);
    if (imgBlob) {
      const formData = new FormData();
      formData.append('file', imgBlob);
      const res = await uploadService.uploadOrgs(header, formData);
      if (res.success) {
        await uploadMedias(res.data);
      } else {
        setStatusButtons(false);
        toast.error(res.error.message);
      }
    }
  };

  const uploadMedias = async data => {
    const resp = await uploadService.postMediaOrgs({
      ...data,
      refer_type: Constant.refer_type.logo
    });
    if (resp.success) {
      setImageSrc(resp.data.url);
      setValue(item.name, resp.data.url);
      setImageData(resp.data);
    } else {
      toast.error(resp.error.message);
      setImageData({});
    }
    setStatusButtons(false);
  };

  const handelRemoveImage = async () => {
    // Trường hợp tạo mới thì xóa trực tiếp hoặc xóa khi chỉnh sửa khi có data request
    if (!isEdit || (isEdit && Object.entries(imageData)?.length > 0)) {
      const body = !imageData?.id;
      let params = {};

      // xóa theo id hoặc xóa theo url
      if (imageData?.id) {
        const { id } = imageData;
        params = { id };
      } else {
        params = {
          url: imageSrc
        };
      }
      const { imageDeleted, messageDelete } = await handleDeleteMediaOrgs(
        params,
        body
      );

      if (!imageDeleted) {
        messageDelete && toast.error(messageDelete);
        return;
      }
    }
    setImageSrc('');
    setValue(item.name, '');
    setImageData({});
  };

  const mediasRequest = async (type, image, index) => {
    const typeRequest = getTypeUpload(type);
    const resp = await uploadService.mediasRequest({ exts: [typeRequest] });
    if (resp.success) {
      resizeUploadOrgs(image, index, uploadAWS, resp.data.items);
    } else {
      setStatusButtons(false);
    }
  };

  const getTypeUpload = type => {
    const values = type.split('/');
    const length = values.length;
    return values[length - 1];
  };

  const setStatusButtons = boolean => {
    setDisableBtn(boolean);
    setDisableSubmit(boolean);
  };

  const getDisabled = value => {
    let disabled = false;
    if (
      (item?.disabledWhenHasValue && value) ||
      (item?.disabledWhenHasValue && item?.valueEmpty)
    ) {
      disabled = true;
    }
    return disabled;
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
            disableBtn={getDisabled() || disableBtn}
          />
        ) : (
          <>
            <div className="logo-wrapper">
              <img src={imageSrc} alt="" />
              <ButtonRemove
                type="button"
                onClick={handelRemoveImage}
                disableBtn={getDisabled()}
              />
            </div>
          </>
        )}
        <span className="description">{`Chấp nhận định dạng jpeg, png và dung lượng <4mb `}</span>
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
