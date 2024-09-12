import { useForm } from 'react-hook-form';
import { useCallback, useEffect, useImperativeHandle, useState } from 'react';
import { toast } from 'react-toastify';

import { Constant } from 'resources';
import { validationsBusiness } from 'utils/validation';
import {
  ButtonRemove,
  ButtonWrapper,
  ContentWrapper,
  ModalWrapper,
  UploadImageButton,
  UploadWrapper
} from './style';

import { dataURItoBlob } from 'utils/common';

import { resizeLogoBusiness } from 'utils/logo-resize';
import UploadImage from '../upload-image';
import styled from 'styled-components';
import { device } from 'styles/break-points';
import { InforBusinessSpecial } from '../shortlist-special';
import { mediaServices, uploadAWSService, userServices } from '@/services';
import { useAppContext } from '@/context';
import { postingServices } from '@/services/posting-service';
import { userAction } from '@/context/actions/user-action';
import { MeasureContent } from '../style';
import { storage } from '@/browser/storage';

const ContainerInput = styled.span`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
const InputWrapper = styled.div`
  width: 100%;
  position: relative;
  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  height: 51px;
  border: 1px solid #dadcdf;
  border-radius: 3px;

  transition: all 0.2s;
  ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props => (props.error ? 'border-color: #C8152B; ' : '')}

  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }
  .text-disable {
    padding: 25px 9px 13px 13px;
    display: block;
    min-width: 0px;
    width: 100%;
    height: 100%;
    border: 0px;
    background-color: transparent;
    padding-right: 40px;
    text-overflow: ellipsis;
    color: #b1b3b5;
    font-size: 14px;
  }

  > input.hidden-input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }
`;
const InputPlaceholder = styled.span`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: -11px;
      top: 12px;
      padding: 0 10px;
      background: #fff;
      font-size: 12px;
      color: #B1B3B5;
      font-weight: 700;
  `
      : `
    left: 0;
    top: 26px;
    font-size: 14px;
  `}
  color: ${props =>
    props.error && props.isShow
      ? '#C8152B'
      : props.isShow
      ? '#B1B3B5'
      : '#212325'};
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  span {
    color: #c8152b;
  }
  &.disable {
    color: rgba(0, 0, 0, 0.15);
    span {
      color: rgba(0, 0, 0, 0.15);
    }
  }
`;

const Input = styled.input`
  padding: 25px 9px 13px 13px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  border-radius: 4px;
  background-color: #fff;
  padding-right: 40px;
  text-overflow: ellipsis;
  cursor: text;

  ${device.down.lg`
    font-size: 14px;
  `}
`;

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

const IconWrapper = styled.button`
  position: absolute;
  right: 0%;
  top: 5%;
  ${props => (props.isDisable ? 'pointer-events: none; opacity: 0.15;' : '')}
  border: 0;
  cursor: pointer;
  width: 44px;
  height: 44px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    pointer-events: none;
    font-size: 15px;
  }
  .icon-close {
    width: 15px;
    height: 15px;
    background: url('/icons/x-button-gray.svg') center center no-repeat;
  }
`;

const fieldName = {
  name: 'name'
};

const maxSize = 31457280; // 30MB

const BusinessContent = props => {
  const {
    item,
    labelFiled,
    setActiveBusiness,
    refFormBusiness,
    actionSaveLocalStore,
    record,
    setRecord,
    submitWithData
  } = props;
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();
  const recordStorage = storage.getCache(Constant.storageKey.posting);

  const [imageSrc, setImageSrc] = useState(
    self.has_business ? self.business.image : ''
  );
  const [disableBtn, setDisableBtn] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inputValue, setInputValue] = useState(
    self?.has_business ? self.business?.name : ''
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    getValues,
    formState: { errors, isDirty }
  } = useForm({ mode: 'onChange' });

  useEffect(() => {
    if (self?.has_business) {
      setValue(fieldName.name, self.business?.name);
    }
  }, [self]);

  //lưu ở local store
  useEffect(() => {
    if (!!record[Constant.posting.business_image] && !self.has_business) {
      setImageSrc(record[Constant.posting.business_image]);
    }
  }, []);

  useEffect(() => {
    if (!!record[Constant.posting.business_name] && !self.has_business) {
      setValue(fieldName.name, record[Constant.posting.business_name]);
      setInputValue(record[Constant.posting.business_name]);
    }
  }, []);

  useImperativeHandle(
    refFormBusiness,
    () => ({
      // handel submit form nếu user chưa có Thông tin doanh nghiệp
      onSubmitBusiness: async () => {
        return !self.has_business && (await handleSubmit(onSubmit)());
      },
      isValid: async () => {
        return !self.has_business && (await isValidName());
      },
      onSubmitBusinessError: async () => {
        return !self.has_business && (await handleSubmit(onError)());
      }
    }),
    [handleSubmit, self]
  );

  const onSubmit = async data => {
    const image =
      recordStorage?.record[Constant.posting.business_image] || imageSrc;

    const params = {
      name: data.name,
      image
    };

    const res = await postingServices.postBusiness(params);
    if (res.success) {
      const resp = await userServices.getSelf();
      if (resp.success) {
        if (submitWithData) {
          await submitWithData(true, recordStorage?.record || record);
        }
        dispatch({
          type: userAction.LOGIN,
          payload: { self: { ...resp.data } }
        });
      }
    } else {
      toast.error(res.error.message);
    }
  };

  const onChangeText = value => {
    setValue(fieldName.name, value, { shouldValidate: true });
    setInputValue(value);
  };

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
      let temp = { ...record };
      temp[Constant.posting.business_image] = resp.data.url;
      setRecord(temp);
      setImageSrc(resp.data.url);
      if (actionSaveLocalStore) {
        actionSaveLocalStore();
      }
      setDisableBtn(false);
    } else {
      setDisableBtn(false);
      toast.error(resp.error.message);
    }
  };

  const onRemoveData = () => {
    let temp = { ...record };
    temp[Constant.posting.business_name] = '';
    setRecord(temp);
    setValue(fieldName.name, '', { shouldValidate: true });
    setInputValue('');
    if (actionSaveLocalStore) {
      actionSaveLocalStore();
    }
  };

  const isValidName = async () => {
    const valid = await trigger(fieldName.name);
    return valid;
  };

  const onError = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handelRemoveImage = () => {
    setImageSrc('');
    setDisableBtn(false);
    let temp = { ...record };
    if (
      !!temp[Constant.posting.business_image] ||
      temp[Constant.posting.business_image] === ''
    ) {
      delete temp[Constant.posting.business_image];
    }
    setRecord(temp);
    if (actionSaveLocalStore) {
      actionSaveLocalStore();
    }
  };

  const onBlur = () => {
    setFocused(false);
    let temp = { ...record };
    temp[Constant.posting.business_name] = getValues(fieldName.name);
    setRecord(temp);
    if (actionSaveLocalStore) {
      actionSaveLocalStore();
    }
  };

  return (
    <ModalWrapper ref={refFormBusiness}>
      {self.has_business ? (
        <InforBusinessSpecial
          callback={() => setActiveBusiness(true)}
          self={self}
          maxWidth={true}
        />
      ) : (
        <ContentWrapper>
          <UploadWrapper>
            <form onSubmit={values => handleSubmit(onSubmit, onError)(values)}>
              <ContainerInput>
                <InputWrapper
                  focused={focused}
                  aria-invalid={!!errors[fieldName.name]}
                  id={fieldName.name}
                >
                  <InputPlaceholder
                    isShow={inputValue != '' || focused}
                    focused={focused}
                    error={!!errors[fieldName.name]}
                  >
                    {labelFiled.label}&nbsp;
                    {item.is_required && <span>*</span>}
                  </InputPlaceholder>
                  <Input
                    value={inputValue}
                    {...register(fieldName.name, {
                      ...validationsBusiness,
                      onChange: e => onChangeText(e.target.value)
                    })}
                    onBlur={onBlur}
                    onFocus={() => setFocused(true)}
                    aria-invalid={!!errors[fieldName.name]}
                  />

                  {inputValue != '' && (
                    <IconWrapper onClick={onRemoveData}>
                      <span className="icon-close"></span>
                    </IconWrapper>
                  )}
                </InputWrapper>

                {errors[fieldName.name] && (
                  <ErrorSpan>{errors[fieldName.name].message}</ErrorSpan>
                )}
              </ContainerInput>
              <div className="form-content">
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
                    <>
                      <div className="logo-wrapper">
                        <img src={imageSrc} alt="" />
                        <ButtonRemove
                          type="button"
                          onClick={handelRemoveImage}
                        />
                        <UploadImageButton
                          maxFile={1}
                          maxSize={maxSize}
                          onDrop={onDrop}
                          disableBtn={disableBtn}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </form>
          </UploadWrapper>
        </ContentWrapper>
      )}
    </ModalWrapper>
  );
};

export default BusinessContent;
