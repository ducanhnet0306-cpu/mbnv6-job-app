import styled from 'styled-components';
import { device } from 'styles/break-points';

export const ModalHeader = styled.div`
  display: flex;
  padding: 12px 16px 15px 16px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
    text-align: center;
  }
  ${device.down.lg`
    padding: 16px 4px;
  `}
  ${props =>
    props.isSuccess ? '' : 'border-bottom: 1px solid var(--cement-lighter);'}
`;

export const BackIcon = styled.button`
  background: url('/icons/chevron-left.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

export const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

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

export const SubModalContent = styled.div`
  /* width: 4px; */
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: calc(100% - 16px);
  `}
  margin: 0 auto;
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

export const OTPStep = styled.div`
  display: flex;
  flex-direction: column;
  margin: 24px 0;
`;

export const RegisterPasswordContent = styled.div`
  padding: 0 16px 32px;
  background-color: var(--state-white);
  border-radius: 0 0 16px 16px;
  .hidden {
    display: none;
  }
  .notice {
    text-align: center;
    color: #000;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    .special {
      color: #084ab9;
      font-size: 13px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
      text-decoration-line: underline;
    }
  }
  .notice-otp {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    text-align: left;
    margin-top: 16px;
    color: #212325;
    .special {
      color: var(--default);
    }
  }
  .notice-important {
    color: #64646d;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }
  .form-wrapper {
    margin-bottom: 16px;
    label {
      color: #27272a;
      font-size: 14px;
      font-style: normal;
      font-weight: 700;
    }
  }
`;

export const InputWrap = styled.div`
  ${device.down.lg`
    width: 340px;
  `}
  width: 400px;
  position: relative;
  display: flex;
  margin-bottom: 16px;
  margin: 0 auto;
  input {
    width: 100%;
    height: 40px;
    font-size: 24px;
    outline: none;
    background: transparent;
    position: absolute;
    inset: 0px 0px 0px 15px;
    letter-spacing: 45.5px;
    font-family: courier;
    z-index: 1;
    padding-left: 28.4px;
    ${device.down.lg`
      letter-spacing: 37.4px;
      padding-left: 21.5px;
      inset: 0px 0px 0px 10px;
    `}
  }
`;

export const InputIconRightWrapper = styled.span`
  top: 15px;
  right: 8px;
  position: absolute;
`;

export const LabelError = styled.div`
  text-align: left;
  margin-top: 4px;
  span {
    color: var(--state-negative);
    font-size: 12px;
    font-weight: 400;
  }
`;

export const ButtonWapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const InputStyled = styled.div`
  display: flex;
  margin: 0 auto;
  width: 340px;
  ${device.down.lg`
    width: 300px;
  `}
  position: relative;
  box-sizing: border-box;
  justify-content: space-between;
  div {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    font-size: 24px;
    border: 1px solid var(--cement-light);
  }
`;

export const OTPcountdown = styled.div`
  display: flex;
  align-items: center;
  span {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
  }
  p {
    color: #808089;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
  }
  button {
    color: #0b74e5;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
    background-color: transparent;
    border: none;
  }
`;

export const ImageWrapper = styled.div`
  display: flex;
  margin-bottom: 24px;

  img {
    margin: auto;
  }
`;

export const CouponWrapper = styled.div`
  padding: 16px;
  &.hidden {
    display: none;
  }
  .title {
    color: #000;
    text-align: center;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    margin-bottom: 16px;
  }
  > div {
    border-radius: 8px;
    background: var(--state-white);
    box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.2);
    padding: 8px 16px;
    .label {
      display: flex;
      align-items: center;
      margin-bottom: 4px;
      p {
        color: #000;
        font-family: Arial;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%;
      }
      .discount {
        margin-left: 10px;
        border-radius: 10px;
        background-color: #d14200;
        color: var(--state-white);
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%;
        padding: 0 8px;
      }
    }

    ul {
      padding-left: 16px;
      li {
        color: #717375;
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%;
      }
    }
  }
`;

export const SuccessWrapper = styled.div`
  text-align: center;
  h2 {
    color: #212325;
    text-align: center;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
    margin-bottom: 24px;
  }
  p {
    color: #000;
    text-align: center;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    margin-bottom: 24px;
  }
`;
