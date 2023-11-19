import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import React from 'react';
import { useDropzone } from 'react-dropzone';
import { NumericFormat } from 'react-number-format';
import { keyframes, styled } from 'styled-components';

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

//---------Input--------------
export const StyledInput = styled.div`
  width: 100%;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
    background: #f4f3f6;
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props => (props.error ? 'border-color: #C8152B;' : '')}
`;

export const StyledInputNumber = styled(NumericFormat).withConfig({
  shouldForwardProp: () => true
})`
  padding: 16px 9px 0px 16px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background-color: transparent;
  padding-right: 40px;
  text-overflow: ellipsis;
  &:disabled {
    color: #000;
    cursor: not-allowed;
    background-color: #f4f3f6;
  }
  ${device.down.lg`
    font-size: 14px;
  `}
`;

export const InputPlaceholder = styled.div`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 14px;
      background: none;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #B1B3B5;
    ${props.isDisable ? 'cursor: not-allowed;' : ''}
  `
      : `
    left: 0;
    top: 25px;
    font-size: 14px;
  `}
  transform: translate(16px, -12px);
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
    color: red;
    margin-left: 2px;
  }
  &.disabled {
    color: #212325;
  }

  .verified {
    padding: 4px;
    margin-left: 4px;
    background-color: #078959;
    color: var(--state-white);
    border-radius: 4px;
    white-space: nowrap;
    font-size: 10px;
    font-weight: 400;
    line-height: 15px;
  }
`;

export const Input = styled.input`
  padding: 16px 9px 0px 16px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background-color: transparent;
  padding-right: 40px;
  text-overflow: ellipsis;
  &:disabled {
    color: #000;
    cursor: not-allowed;
    background-color: #f4f3f6;
  }
  ${device.down.lg`
    font-size: 14px;
  `}
`;

export const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);
`;

//---------Input item--------------
export const InputItemWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const InputItemDetailWrapper = styled.div`
  width: fit-content;
  padding: 4px 16px 4px 16px;
  border-radius: 16px;
  background: #f4f3f6;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  pointer-events: ${props => (props.disable ? 'none' : 'all')};

  ${props =>
    !props.isMobile &&
    `  &:hover {
    background: #edf8fc;
    color: #084ab9;
  }`}

  &.active {
    background: #edf8fc;
    color: #084ab9;
  }
`;

export const Title = styled.div`
  .label {
    color: #000;
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 8px;
  }

  .required {
    color: #bf1d28;
  }
`;

export const InputItemDetail = props => {
  const { item, handleClick, active, disable, isMobile } = props;

  return (
    <InputItemDetailWrapper
      className={active && 'active'}
      onClick={handleClick}
      disable={disable}
      isMobile={isMobile}
    >
      {item.name}
    </InputItemDetailWrapper>
  );
};

//-------------------------------------------
export const InputTextSub = styled.span`
  position: absolute;
  right: 20px;
  top: 0;
  padding: 0 10px;
  background: #fff;
  font-size: 12px;
  color: #b1b3b5;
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
  ${props => (props.focused ? 'color: #52ABF4;' : '')}
  ${props => (props.error ? 'color: #C8152B;' : '')}
`;

export const SpecialLabel = styled.div`
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
`;

const TooltipWrapper = styled.div`
  background-color: #000000;
  padding: 4.5px 8px;
  border-radius: 4px;
`;

const TooltipContent = styled.div`
  span {
    font-size: 14px;
    line-height: 21px;
    color: #ffffff;
  }
`;

export const Tooltip = ({ title }) => {
  return (
    <TooltipWrapper>
      <TooltipContent>
        <span>{title}</span>
      </TooltipContent>
    </TooltipWrapper>
  );
};

const HelperTextWrapper = styled.span`
  font-size: 12px;
  font-style: italic;
  font-weight: 400;
  line-height: 18px;
  font-style: italic;
  color: var(--default);
`;

export const HelperText = ({ message }) => (
  <HelperTextWrapper>{message}</HelperTextWrapper>
);

export const SatisfiedRequired = () => (
  <HelperText message="Thông tin cần có để đạt hồ sơ tốt" />
);

/** --------------- Upload image --------------- */
const UploadWrapper = styled.div`
  width: 109px;
  height: 109px;
  border: 1px dashed #ffc7ad;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fff1eb;

  p {
    font-size: 12px;
    font-weight: 700;
    line-height: 16px;
    color: #ff9362;
  }
`;

const IconCamera = styled.div`
  width: 48px;
  height: 48px;
  background: url('/images/camera-fill-orange.png') no-repeat center;
`;

const ImageUploadedBlock = styled.div`
  width: 108px;
  height: 108px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
  z-index: 1;
  background-color: ${props =>
    props.status == Constant.upload.image.status.error
      ? 'rgba(237, 111, 103, 0.2)'
      : 'var(--lightest)'};

  ${props =>
    props.status == Constant.upload.image.status.success
      ? 'border: none;'
      : `border: 1px solid var(${
          props.status == Constant.upload.image.status.error
            ? '--state-negative'
            : '--light'
        });`}

  p {
    color: var(--state-negative);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  :hover {
    cursor: move;
  }
`;

const ButtonRemove = styled.div`
  width: 30px;
  height: 30px;
  position: absolute;
  cursor: pointer;
  top: 6px;
  right: 5px;

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    position: absolute;
    right: 10px;
    top: 10px;
    z-index: 3;
    background: url('/icons/x-button.svg') no-repeat center;
    cursor: pointer;
  }

  &::after {
    content: '';
    position: absolute;
    background-color: var(--state-white);
    width: 22px;
    height: 22px;
    right: 4px;
    top: 4px;
    border-radius: 50%;
    z-index: 2;
  }
`;

const ButtonMove = styled(ButtonRemove)`
  left: 6px;

  &::before {
    content: '';
    width: 16px;
    height: 16px;
    background-size: 24px;
    background: url('/images/move.png') no-repeat center;
    position: absolute;
    right: 7px;
    top: 7px;
    opacity: 0.8;
  }
`;

const IconError = styled.div`
  height: 20px;
  width: 20px;
  background: url('/icons/error-icon.svg') no-repeat center;
`;

const ProgressBarWrapper = styled.div`
  width: 76px;
  border-radius: 3px;
  background-color: var(--state-base);
`;

const fillBar = keyframes`
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
`;

const ProgressBar = styled.div`
  width: 50%;
  height: 6px;
  border-radius: 3px;
  background-color: var(--default);
  animation: ${fillBar} 3s infinite;
`;

const ButtonEdit = styled(ButtonRemove)`
  top: unset;
  bottom: 10px;
  left: 6px;

  &::before {
    content: '';
    width: 14px;
    height: 14px;
    background: url('/icons/camera-fill-black.svg') no-repeat center;
    background-size: 14px;
    position: absolute;
    right: 8px;
    top: 8px;
    cursor: pointer;
  }
`;

export const UploadImage = props => {
  const { onDrop, maxFiles, maxSize, sizeMin, title } = props;
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': [], 'image/gif': [], 'image/png': [] },
    maxFiles: maxFiles,
    maxSize: maxSize,
    noDrag: true,
    multiple: maxFiles > 1
  });

  return (
    <>
      <UploadWrapper sizeMin={sizeMin} {...getRootProps()}>
        <input {...getInputProps()} />
        <IconCamera />
        {title && <p>{title}</p>}
      </UploadWrapper>
    </>
  );
};

export const ImageUploaded = props => {
  const { data, removeImage, editImage, disableBtn } = props;
  const status = data.id ? Constant.upload.image.status.success : data.status;

  return (
    <ImageUploadedBlock status={status}>
      {/* <ButtonMove className="image-ondrag" /> */}
      {!disableBtn && <ButtonRemove onClick={e => removeImage(data, e)} />}

      {(() => {
        if (status == Constant.upload.image.status.error) {
          return (
            <>
              <IconError />
              <p>Lỗi tải ảnh</p>
            </>
          );
        } else if (
          status == Constant.upload.image.status.waiting ||
          !data.url
        ) {
          return (
            <ProgressBarWrapper>
              <ProgressBar></ProgressBar>
            </ProgressBarWrapper>
          );
        } else {
          return (
            <>
              <ButtonEdit onClick={e => editImage(data, e)} />
              <img src={data.url} alt="" className="image-ondrag" />
            </>
          );
        }
      })()}
    </ImageUploadedBlock>
  );
};
