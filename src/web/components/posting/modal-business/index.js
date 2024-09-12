import { useForm } from 'react-hook-form';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { Constant, Resources } from 'resources';
import { validationsBusiness } from 'utils/validation';
import {
  ButtonRemove,
  ButtonWrapper,
  ContentWrapper,
  IconWrapper,
  InputPlaceholder,
  InputWrapper,
  LabelError,
  ModalBackdrop,
  ModalContent,
  ModalDialog,
  ModalHeader,
  ModalWrapper,
  PickingWrapper,
  UploadImage,
  UploadImageButton,
  UploadWrapper,
  WrapperButton
} from './style';

import { bodyOverflow, dataURItoBlob } from 'utils/common';
import { resizeLogoBusiness } from 'utils/logo-resize';
import { mediaServices, uploadAWSService, userServices } from '@/services';
import { postingServices } from '@/services/posting-service';
import { userAction } from '@/context/actions/user-action';
import { useAppContext } from '@/context';
import { Button, ButtonVariant } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';

const steps = {
  picking: 1,
  upload: 2
};

const fieldName = {
  name: 'name'
};

const maxSize = 31457280; // 30MB

const ModalBusiness = props => {
  const {
    active,
    setActive,
    record,
    setRecord,
    setConfig,
    actionSaveLocalStore
  } = props;
  const {
    state: {
      common: { isMobile },
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [step, setStep] = useState(
    record.job_business_type ? steps.upload : steps.picking
  );

  const [imageSrc, setImageSrc] = useState(
    self.has_business ? self.business.image : ''
  );
  const [disableBtn, setDisableBtn] = useState(false);
  const [focused, setFocused] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm({ mode: 'onChange' });

  useEffect(() => {
    bodyOverflow(active);
    return () => {
      bodyOverflow(false);
    };
  }, [active]);

  useEffect(() => {
    if (self.has_business) {
      setValue(fieldName.name, self.business?.name);
    }
  }, [self]);

  const onDrop = useCallback((acceptedFile, rejectFile) => {
    acceptedFile.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = theFile => {
        const image = new Image();
        image.src = theFile.target.result;
        image.onload = () => {
          resizeLogoBusiness(image, index, uploadAWS);
          setDisableBtn(true);
        };
      };
      reader.readAsDataURL(file);
    });

    if (rejectFile.length > 0) {
      let listFileLarge = rejectFile.filter(
        item => item.errors[0].code == 'file-too-large'
      );
      listFileLarge.forEach(element => {
        toast.error(`Ảnh ${element.file.name} đã vượt quá 30MB.`);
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
        toast.error(res.error.message);
      }
    }
  };

  const uploadMedias = async data => {
    const resp = await mediaServices.postMedia({
      ...data,
      refer_type_id: 1,
      media_type: 1
    });
    if (resp.success) {
      setImageSrc(resp.data.url);
    } else {
      toast.error(resp.error.message);
    }
    setDisableBtn(false);
  };

  const handleClose = () => {
    if (!record.job_business_type || !self.has_business) {
      let recordTemp = {};
      recordTemp[Constant.posting.anonymous] =
        record[Constant.posting.anonymous];
      recordTemp[Constant.posting.name] = record[Constant.posting.name];
      recordTemp[Constant.posting.phone] = record[Constant.posting.phone];
      setRecord(recordTemp);
      setConfig({});
    }
    setActive(false);
  };

  const onSubmit = async data => {
    const res = await postingServices.postBusiness({
      name: data.name,
      image: imageSrc
    });
    if (res.success) {
      const resp = await userServices.getSelf();
      if (resp.success) {
        toast.success(res.data.message);
        dispatch({
          type: userAction.LOGIN,
          payload: { self: { ...resp.data } }
        });

        setActive(false);
        if (actionSaveLocalStore) {
          actionSaveLocalStore();
        }
      }
    } else {
      toast.error(res.error.message);
    }
  };

  const onRemoveData = () => {
    setValue(fieldName.name, '', { shouldValidate: true });
  };

  return (
    <>
      <Popup
        open={active}
        onClose={handleClose}
        width="480px"
        height={isMobile ? '656px' : '680px'}
        type={isMobile ? PopupType.pinBottom70Percent : PopupType.center}
        headerConfig={{ title: 'Xác thực thông tin' }}
        scrollBody={false}
        body={
          <ModalWrapper>
            <ContentWrapper>
              <UploadWrapper>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="form-content">
                    <InputWrapper
                      focused={focused}
                      aria-invalid={!!errors[fieldName.name]}
                      id={fieldName.name}
                    >
                      <InputPlaceholder
                        isShow={watch(fieldName.name) != '' || focused}
                        focused={focused}
                        error={!!errors[fieldName.name]}
                      >
                        Tên doanh nghiệp
                        <span>*</span>
                      </InputPlaceholder>
                      <input
                        type="text"
                        {...register(fieldName.name, validationsBusiness)}
                        onBlur={() => setFocused(false)}
                        onFocus={() => setFocused(true)}
                        aria-invalid={!!errors[fieldName.name]}
                      />
                      {watch(fieldName.name) != '' && (
                        <IconWrapper onClick={onRemoveData}>
                          <span className="icon-close"></span>
                        </IconWrapper>
                      )}
                    </InputWrapper>

                    {errors[fieldName.name] && (
                      <LabelError floatLeft={true}>
                        {errors[fieldName.name].message}
                      </LabelError>
                    )}

                    <div className="form-wrapper">
                      <label>Logo công ty</label>
                      {imageSrc == '' ? (
                        <UploadImage
                          maxFile={1}
                          maxSize={maxSize}
                          onDrop={onDrop}
                          disableBtn={disableBtn}
                        />
                      ) : (
                        <div className="logo-wrapper">
                          <img src={imageSrc} alt="" />
                          <ButtonRemove
                            type="button"
                            onClick={() => setImageSrc('')}
                          />
                          <UploadImageButton
                            maxFile={1}
                            maxSize={maxSize}
                            onDrop={onDrop}
                            disableBtn={disableBtn}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <WrapperButton>
                    <Button
                      type="submit"
                      variant={ButtonVariant.solidBlue}
                      disabled={disableBtn}
                    >
                      Lưu chỉnh sửa
                    </Button>
                  </WrapperButton>
                </form>
              </UploadWrapper>
            </ContentWrapper>
          </ModalWrapper>
        }
      />
    </>
  );
};

export default ModalBusiness;
