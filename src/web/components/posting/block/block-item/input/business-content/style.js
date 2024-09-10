import styled from 'styled-components';
import { device } from 'styles/break-points';
import { Resources } from 'resources';
import { useDropzone } from 'react-dropzone';

export const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: visible;
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
`;

export const ModalWrapper = styled.div`
  width: 100%;
  height: 100%;
`;

export const ModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;
  ${device.up.lg`
    margin: 20px auto;
    min-height: calc(100% - 60px);
    max-width: 572px;
  `}
  ${device.down.lg`
    width: 100%;
    height: 100%;
  `}
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
  }
  ${device.down.lg`
    padding: 16px 4px;
  `}
  border-bottom: 1px solid var(--cement-lighter);
`;

export const IconWrapper = styled.button`
  border: 0;
  cursor: pointer;
  width: 40px;
  height: 40px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    pointer-events: none;
    font-size: 15px;
    &.icon-arrow-left {
      font-size: 22px;
      ${device.down.lg`
        font-size: 20px;
      `}
    }
    &.icon-close {
      font-size: 22px;
      ${device.down.lg`
        font-size: 20px;
      `}
    }
  }
  ${props => (props.isReadOnly ? 'pointer-events: none; opacity: 0.15;' : '')}
`;

export const ModalContent = styled.div`
  width: 100%;
  height: 100%;
  background-color: var(--state-white);
  position: relative;

  ${device.down.lg`
    margin: 0 auto;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
  `}
  ${device.up.lg`
    border-radius: 16px;
  `}
  img {
    width: 100%;
  }
`;

export const ButtonCloseWrapper = styled.button`
  position: absolute;
  background: url(${Resources.icon.staticUrl}/images/icon/24/close/lineal.svg)
    center center no-repeat;
  border: 0;
  cursor: pointer;
  top: 22px;
  right: 22px;
  width: 24px;
  height: 24px;
`;
export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  h2 {
    font-weight: 400;
    font-size: 16px;
    line-height: 24px;
    color: #454749;
    text-align: center;
    margin-bottom: 40px;
  }
  img {
    width: 160px;
    height: 160px;
    margin: 0 auto;
  }
`;

export const LabelError = styled.span`
  color: var(--state-negative);
  font-size: 12px;
`;

export const PickingWrapper = styled.div`
  padding: 16px;
  ${device.up.lg`
    min-height: 400px;
  `}
  h5 {
    color: #000;
    font-size: 15px;
    font-weight: 700;
    line-height: 150%;
  }
  .picking-item {
    display: flex;
    padding: 12px 16px;
    align-items: center;
    border-radius: 8px;
    border: 1px solid #dadcdf;
    margin-top: 8px;
    cursor: pointer;
    .image-wrapper {
      width: 64px;
      height: 64px;
      margin-right: 16px;
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    p {
      color: #000;
      font-size: 16px;
      ${device.down.lg`
        font-size: 15px;
      `}
      font-weight: 700;
      line-height: 20px;
    }
  }
`;

export const UploadWrapper = styled.div`
  .logo-wrapper {
    width: 108px;
    height: 108px;
    position: relative;
    border: 1px solid #dadcdf;
    border-radius: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      width: 108px;
      height: 108px;
      object-fit: cover;
      border-radius: 8px;
      padding: 1px;
    }
  }
  form {
    display: flex;
    flex-direction: column;
    gap: 14px;
    .form-content {
    }
    .form-wrapper {
      display: flex;
      flex-direction: column;
      gap: 12px;
      label {
        color: #000;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%;
        .danger {
          color: #c8152b;
        }
      }
      input {
        border: 1px solid #dadcdf;
        height: 46px;
        padding: 13px 12px;
        color: var(--cement-darkest);
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
        border-radius: 8px;
        width: 100%;
        cursor: auto;
        &[aria-invalid='true'],
        &[aria-valid='false'] {
          border: 1px solid var(--state-negative);
        }
      }
    }
    .notice {
      color: #000;
      font-size: 12px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }
`;

export const ButtonRemove = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  border-radius: 50%;
  background-color: var(--state-white);
  background-image: url(${Resources.icon.staticUrl}/icons/x-button.svg);
  background-size: 20px;
  background-position: center;
  background-repeat: no-repeat;
  width: 24px;
  height: 24px;
`;

const ButtonEdit = styled.button`
  position: absolute;
  bottom: 5px;
  right: 5px;
  border-radius: 50%;
  background-color: var(--state-white);
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    background-image: url(${Resources.icon.staticUrl}/icons/edit-icon.svg);
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 16px;
    height: 16px;
  }
`;

export const ButtonWrapper = styled.div`
  width: 100%;
  border-top: 1px solid #dadcdf;
  margin-top: 18px;
  padding: 12px 16px 24px 16px;
  box-shadow: 0px -2px 8px 0px rgba(182, 182, 182, 0.18);
  button {
    border-radius: 8px;
    background-color: var(--rug-default);
    color: var(--state-white);
    text-align: center;
    font-size: 15px;
    font-weight: 700;
    line-height: 150%;
    width: 100%;
    padding: 8.5px;
  }
  ${device.down.lg`
    position: fixed;
    bottom: 0;
  `}
`;
export const InputWrapper = styled.div`
  width: 100%;
  position: relative;
  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  height: ${props => (props.isArea ? '140px' : '46px')};
  border: 1px solid #dadcdf;
  border-radius: 4px;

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
    padding: 13px 9px 13px 13px;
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
`;

export const UploadImageButton = props => {
  const { maxSize, onDrop, disableBtn, maxFile } = props;

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: 'image/jpeg,image/gif,image/png',
    maxFiles: maxFile,
    maxSize: maxSize,
    noDrag: true
  });

  return (
    <>
      <ButtonEdit disableBtn={disableBtn} type="button" {...getRootProps()}>
        <input {...getInputProps()} />
        <span></span>
      </ButtonEdit>
    </>
  );
};
