import { Constant } from '@/resources';
import { device } from '@/styles/break-points';
import React, { forwardRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { NumericFormat } from 'react-number-format';
import styled, { css, keyframes } from 'styled-components';

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: ${props => (props.width ? `${props.width}` : '')};
  ${device.down.lg`
    width: 100%;

  `}
`;

//---------Input--------------
export const StyledInput = styled.div`
  width: 100%;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  background: #fff;
  transition: all 0.2s;
  position: relative;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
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

  ${props => props?.customHeightArea && `height: ${props?.customHeightArea}px`}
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
      background: transparent;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #B1B3B5;
    ${props.isDisable ? 'cursor: not-allowed;background:#f4f3f6;' : ''}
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
  width: calc(100% - 25px);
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
  .required {
    color: #bf1d28;
  }
`;

export const Input = styled.input`
  padding: 16px 9px 0px 16px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  border-radius: 4px;
  background-color: #fff;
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
  ${props =>
    props?.capitalize &&
    css`
      text-transform: capitalize;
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
  position: relative;

  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }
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
  border-radius: 4px;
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
  ${props => props?.hiddenLength && `display: none;`}
`;

export const SpecialLabel = styled.div`
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  .required {
    color: #bf1d28;
  }
`;

const TooltipWrapper = styled.div`
  background-color: #000000;
  padding: 4.5px 8px;
  border-radius: 4px;
  position: absolute;
  top: 8px;
  right: 40px;
  width: fit-content;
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
  display: ${props => (props.isHidden ? 'none' : 'flex')};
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
`;

const Action = styled.div`
  padding: 4px;
  background-color: var(--state-white);
  width: 24px;
  height: 24px;
  border-radius: 50%;

  img {
    cursor: pointer;
  }
`;

const RemoveButton = styled(Action)`
  position: absolute;
  cursor: pointer;
  top: 6px;
  right: 6px;
  z-index: 2;
`;

const EditButton = styled(Action)`
  position: absolute;
  cursor: pointer;
  bottom: 6px;
  right: 6px;
  z-index: 2;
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

const BaseContentApply = styled.div`
  width: 175px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid #dddde3;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  .title {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #212325;
  }
  .icon {
    width: 20px;
    height: 20px;
    background: url('/icons/personal/plus-upload.svg') no-repeat center;
  }
`;

const ImageUploadedBlockApply = styled.div`
  width: ${props => (props?.url ? 'auto' : '72px')};
  height: 72px;
  border-radius: 8px;
  display: flex;
  flex-direction: ${props => (props?.url ? 'row' : 'column')};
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

  ${({ url }) =>
    url &&
    css`
      border-radius: 0px;
      background-color: transparent;
      img {
        width: 72px;
        height: 72px;
        border-radius: 8px;
        object-fit: cover;
      }
    `}

  .image-content {
    display: flex;
    align-items: flex-end;
    flex-direction: row;
    gap: 16px;
  }
`;

const RemoveButtonApply = styled.span`
  position: absolute;
  cursor: pointer;
  top: 6px;
  right: 6px;
  left: 47px;
  background-color: var(--state-white);
  border-radius: 50%;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  img {
    width: 16px;
    height: 16px;
  }
`;

const ProgressBarWrapperApply = styled.div`
  width: 80%;
  border-radius: 3px;
  background-color: var(--state-base);
`;

export const WrapperCloseButton = styled.div`
  display: flex;
  justify-content: center;
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  align-items: center;
  z-index: 1;
  padding: 0 8px;
  cursor: text;
  .button-close {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
`;

export const UploadImage = forwardRef((props, ref) => {
  {
    const { onDrop, maxFiles, maxSize, sizeMin, title, hidden } = props;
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
        <UploadWrapper isHidden={hidden} sizeMin={sizeMin} {...getRootProps()}>
          <input {...getInputProps()} ref={ref} />
          <IconCamera />
          {title && <p>{title}</p>}
        </UploadWrapper>
      </>
    );
  }
});

UploadImage.displayName = 'UploadImage';

export const ImageUploaded = ({ data, editImage, removeImage, disableBtn }) => {
  const status = data.id ? Constant.upload.image.status.success : data.status;

  return (
    <ImageUploadedBlock status={status}>
      {!disableBtn && (
        <RemoveButton onClick={removeImage}>
          <img alt="" src="/icons/x-button.svg" />
        </RemoveButton>
      )}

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
              <ProgressBar />
            </ProgressBarWrapper>
          );
        } else {
          return (
            <>
              <EditButton onClick={e => editImage(data, e)}>
                <img alt="" src="/icons/edit-icon.svg" width={16} height={16} />
              </EditButton>
              <img src={data.url} alt="" className="image-ondrag" />
            </>
          );
        }
      })()}
    </ImageUploadedBlock>
  );
};

export const ContentUpload = ({ onClick, title }) => {
  return (
    <BaseContentApply onClick={onClick}>
      <span className="icon"></span>
      <p className="title">{title}</p>
    </BaseContentApply>
  );
};

export const ImageUploadedApply = ({
  data,
  editImage,
  disableBtn,
  removeImage
}) => {
  const status = data.id ? Constant.upload.image.status.success : data.status;

  return (
    <ImageUploadedBlockApply status={status} url={data?.url ? 'url' : ''}>
      {!disableBtn && (
        <RemoveButtonApply onClick={removeImage}>
          <img alt="" src="/icons/x-button.svg" />
        </RemoveButtonApply>
      )}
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
            <ProgressBarWrapperApply>
              <ProgressBar />
            </ProgressBarWrapperApply>
          );
        } else {
          return (
            <>
              {data.url && (
                <div className="image-content">
                  <img src={data.url} alt="" className="image-ondrag" />
                  <ContentUpload
                    onClick={e => editImage(data, e)}
                    title="Tải lên ảnh khác"
                  />
                </div>
              )}
            </>
          );
        }
      })()}
    </ImageUploadedBlockApply>
  );
};
