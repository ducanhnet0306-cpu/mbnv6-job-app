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
import { mediaServices, uploadAWSService } from '@/services';
import { useAppContext } from '@/context';

const ContainerInput = styled.span`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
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
  input {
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
    actionSaveLocalStore,
    record,
    setRecord
  } = props;
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [imageSrc, setImageSrc] = useState(
    self.has_business ? self.business.image : ''
  );
  const [disableBtn, setDisableBtn] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inputValue, setInputValue] = useState(
    self?.has_business ? self.business?.name : ''
  );

  const { required, maxLength } = validationsBusiness;

  const [error, setError] = useState('');

  useEffect(() => {
    if (self?.has_business) {
      setError('');
    }
  }, []);

  useEffect(() => {
    if (self?.has_business) {
      setInputValue(self.business?.name);
    }
  }, [self]);

  useEffect(() => {
    let temp = { ...record };
    if (imageSrc && !self.has_business) {
      temp[Constant.posting.business_image] = imageSrc;
      setRecord(temp);
      if (actionSaveLocalStore) {
        actionSaveLocalStore();
      }
    }
  }, [imageSrc, self]);

  //lưu ở local store
  useEffect(() => {
    if (!!record[Constant.posting.business_image] && !self.has_business) {
      setImageSrc(record[Constant.posting.business_image]);
    }
  }, []);

  useEffect(() => {
    if (!!record[Constant.posting.business_name] && !self.has_business) {
      setInputValue(record[Constant.posting.business_name]);
    }
  }, []);

  const onChangeText = value => {
    setInputValue(value);
    validErrorBusiness(value);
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
      setImageSrc(resp.data.url);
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
    setInputValue('');
    if (actionSaveLocalStore) {
      actionSaveLocalStore();
    }
    setError(required);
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
    setError('');
    setFocused(false);
    let temp = { ...record };
    temp[Constant.posting.business_name] = inputValue;
    setRecord(temp);
    if (actionSaveLocalStore) {
      actionSaveLocalStore();
    }
    validErrorBusiness(inputValue);
  };

  const validErrorBusiness = value => {
    if (!value) {
      setError(required);
    } else {
      if (value.length > 100) {
        setError(maxLength.message);
      } else {
        setError('');
      }
    }
  };

  return (
    <ModalWrapper>
      {self.has_business ? (
        <InforBusinessSpecial
          callback={() => setActiveBusiness(true)}
          self={self}
          maxWidth={true}
        />
      ) : (
        <ContentWrapper>
          <UploadWrapper>
            <ContainerInput>
              <InputWrapper
                focused={focused}
                aria-invalid={!!error}
                id={fieldName.name}
              >
                <InputPlaceholder
                  isShow={inputValue != '' || focused}
                  focused={focused}
                  error={!!error}
                >
                  {labelFiled.label}&nbsp;
                  {item.is_required && <span>*</span>}
                </InputPlaceholder>

                <input
                  placeholder=""
                  id={Constant.posting.business_name}
                  value={inputValue}
                  onChange={e => onChangeText(e.target.value)}
                  onBlur={onBlur}
                  onFocus={() => setFocused(true)}
                  maxLength={maxLength.value}
                  required
                  onInvalid={e => {
                    e?.target?.setCustomValidity(' ');
                    validErrorBusiness(inputValue);
                  }}
                  onInput={e => e?.target?.setCustomValidity('')}
                />

                {inputValue != '' && (
                  <IconWrapper onClick={onRemoveData}>
                    <span className="icon-close"></span>
                  </IconWrapper>
                )}
              </InputWrapper>

              {error && <ErrorSpan>{error}</ErrorSpan>}
            </ContainerInput>

            <div className="fo>rm-content">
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
                      <ButtonRemove type="button" onClick={handelRemoveImage} />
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
          </UploadWrapper>
        </ContentWrapper>
      )}
    </ModalWrapper>
  );
};

export default BusinessContent;
