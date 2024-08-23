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
  LabelError,
  ModalBackdrop,
  ModalContent,
  ModalDialog,
  ModalHeader,
  ModalWrapper,
  PickingWrapper,
  UploadImage,
  UploadImageButton,
  UploadWrapper
} from './style';

import { bodyOverflow, dataURItoBlob } from 'utils/common';
import { resizeLogoBusiness } from 'utils/logo-resize';
import { mediaServices, uploadAWSService, userServices } from '@/services';
import { postingServices } from '@/services/posting-service';
import { userAction } from '@/context/actions/user-action';
import { useAppContext } from '@/context';

const steps = {
  picking: 1,
  upload: 2
};

const fieldName = {
  name: 'name'
};

const maxSize = 31457280; // 30MB

const ModalBusiness = props => {
  const { active, setActive, record, setRecord, setConfig } = props;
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

  useEffect(() => {
    console.log('self >>>', self);
  }, [self]);

  const [imageSrc, setImageSrc] = useState(
    self.has_business ? self.business.image : ''
  );
  const [disableBtn, setDisableBtn] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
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
      setDisableBtn(false);
    } else {
      toast.error(resp.error.message);
    }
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

  const handleBack = () => {
    if (step == steps.upload) {
      setStep(steps.picking);
    }
  };

  const pickJobBusiness = id => {
    changeRecord(Constant.job_business_type[`${id}`].code);
    if (id == 'business' && !self.has_business) {
      setStep(steps.upload);
    } else {
      setActive(false);
    }
  };

  const changeRecord = id => {
    let temp = { ...record };
    temp.job_business_type = id;
    setRecord(temp);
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
        changeRecord(Constant.job_business_type.business.code);
        setActive(false);
      }
    } else {
      toast.error(res.error.message);
    }
  };

  return (
    <>
      <ModalBackdrop />
      <ModalWrapper>
        <ModalDialog>
          <ModalContent>
            <ModalHeader>
              <IconWrapper type="button" smaller={true} onClick={handleBack}>
                {step == steps.upload && (
                  <span className="icon-arrow-left"></span>
                )}
              </IconWrapper>
              <p>Xác thực thông tin</p>
              <IconWrapper type="button" smaller={true} onClick={handleClose}>
                <span className="icon-close"></span>
              </IconWrapper>
            </ModalHeader>
            <ContentWrapper>
              {step == steps.picking ? (
                <PickingWrapper>
                  <h5>Bạn đăng tin với tư cách gì:</h5>
                  <div
                    className="picking-item"
                    onClick={() => pickJobBusiness('business')}
                  >
                    <div className="image-wrapper">
                      <img
                        src={`${Resources.images.staticUrl}/images/detail/business.svg`}
                        alt=""
                      />
                    </div>
                    <p>Doanh nghiệp/ Hộ kinh doanh</p>
                  </div>
                  <div
                    className="picking-item"
                    onClick={() => pickJobBusiness('personal')}
                  >
                    <div className="image-wrapper">
                      <img
                        src={`${Resources.images.staticUrl}/images/detail/personal.svg`}
                        alt=""
                      />
                    </div>
                    <p>Cá Nhân</p>
                  </div>
                </PickingWrapper>
              ) : (
                <UploadWrapper>
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="form-content">
                      <div className="form-wrapper">
                        <label>
                          Tên doanh nghiệp <span className="danger">*</span>
                        </label>
                        <input
                          type="text"
                          aria-invalid={!!errors.name}
                          {...register(fieldName.name, validationsBusiness)}
                        />
                        {errors[fieldName.name] && (
                          <LabelError floatLeft={true}>
                            {errors[fieldName.name].message}
                          </LabelError>
                        )}
                      </div>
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
                      <p className="notice">
                        *Lưu ý: Thông tin doanh nghiệp sẽ gắn với tài khoản. Cần
                        liên hệ với nhân viên chăm sóc nếu muốn thay đổi thông
                        tin này
                      </p>
                    </div>
                    <ButtonWrapper>
                      <button type="submit">
                        {self.has_business ? 'Cập nhật' : 'Xác nhận'}
                      </button>
                    </ButtonWrapper>
                  </form>
                </UploadWrapper>
              )}
            </ContentWrapper>
          </ModalContent>
        </ModalDialog>
      </ModalWrapper>
    </>
  );
};

export default ModalBusiness;
