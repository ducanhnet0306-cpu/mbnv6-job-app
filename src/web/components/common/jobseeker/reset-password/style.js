import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  z-index: 9002;
  visibility: visible;
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
  ${props => {
    if (props.isSearch) {
      return device.down.lg(`top: 50px;`);
    }
    return device.down.lg(`top: 30%;`);
  }}
  ${device.up.lg`
    top: 0;
  `}
`;

export const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;
  ${device.up.lg`
    margin: 20px auto;
    min-height: calc(100% - 60px);
    max-width: 400px;
  `}
  ${device.down.lg`
    width: 100%;
  `}
`;

export const SubModalContent = styled.div`
  width: 490px;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: calc(100% - 16px);
  `}
  margin: 0 auto;
`;

export const ModalHeader = styled.div`
  display: flex;
  padding: 16px;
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

export const SubModalBackDrop = styled.div`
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

export const RegisterPasswordContent = styled.div`
  padding: 16px;
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;

  form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .notice {
    color: #000;
    font-size: 13px;
    line-height: 20px;
    text-align: center;

    .special {
      color: #084ab9;
      text-decoration-line: underline;
    }
  }

  .notice-important {
    color: #64646d;
    font-size: 10px;
    line-height: 15px;
    margin-top: 4px;
    text-align: center;
  }
`;

const eyeIcon = '/icons/eye-close.svg';
const eyeCloseIcon = '/icons/eye.svg';
export const EyeIcon = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  background: url(${props => (props.show ? eyeCloseIcon : eyeIcon)}) center
    no-repeat;
`;
