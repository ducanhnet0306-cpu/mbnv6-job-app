import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

export const LoginWrapper = styled.div`
  position: relative;
  padding: 36px;

  ${device.down.lg`
    padding: 16px;
    height: 100%;
  `}
`;

export const Content = styled.div`
  display: flex;
  gap: 24px;
`;

export const LeftContent = styled.div`
  width: 247px;
  flex: none;

  .logo-wrapper {
    padding: 7.5px 0;
  }
`;

export const ImageContent = styled.div`
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;

  > span {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    text-align: center;
    color: #000;
  }

  &.mobile-only {
    margin-top: 0;
    margin-bottom: 24px;
    align-items: center;
  }
`;

export const RightContent = styled.div`
  flex: 1;
`;

export const HeaderPC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7.5px 0;

  .title {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
    color: #000;
  }

  .close-icon {
    width: 15px;
    height: 15px;
    background: url('/images/detail/close.svg') center no-repeat;
  }
`;

export const HeaderMobile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  button {
    align-self: flex-end;
    width: 24px;
    height: 24px;
    background: url() center no-repeat;

    > span {
      font-size: 24px;
    }
  }

  .title {
    font-size: 24px;
    font-weight: 700;
    line-height: 36px;
    color: #000;
  }
`;

export const Form = styled.form`
  margin-top: 32px;

  width: 100%;
  max-width: 316px;

  ${device.down.lg`
    margin-top: 4px;
    max-width: 100%;
  `}
`;

export const PhoneStep = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  > .label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #27272a;
  }

  > input {
    height: 40px;
    border-radius: 4px;
    border: solid 1px#DDDDE3;
    color: #212325;
    background-color: #fff;
    padding: 8px;
    padding-left: 16px;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;

    &::placeholder {
      color: #b1b3b5;
    }

    &[aria-invalid='true'] {
      border: 1px solid #bf1d28;
    }
  }

  > .error {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
    color: #bf1d28;
  }
`;

export const Button = styled.button`
  height: 40px;
  width: 100%;
  border-radius: 8px;
  border: solid 1px var(--default);
  text-align: center;

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;

  color: #fff;
  background-color: var(--default);

  ${props =>
    props.isVerify &&
    css`
      background-color: #0671ca;
      border-color: #0671ca;
    `}

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

export const BackButton = styled(Button)`
  border: none;
  background-color: #fff;
  color: #27272a;

  &:hover {
    border: solid 1px #27272a;
  }
`;

export const PhoneInfo = styled.p`
  font-size: 14px;
  line-height: 21px;
  color: #000000;

  ${device.down.lg`
    margin-top: 16px;
  `}
`;

export const OtpWrapper = styled.div`
  margin-top: 16px;

  .label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #27272a;

    margin-bottom: 4px;
  }

  ${device.down.lg`
    .otp-input {
      justify-content: space-between;
    }
  `}
`;

export const OTPCountdown = styled.div`
  margin-top: 12px;

  span {
    color: #27272a;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  button {
    color: var(--default);
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    background-color: transparent;
  }
`;

export const OTPButtons = styled.div`
  margin-top: 12px;

  button:nth-child(n + 2) {
    margin-top: 8px;
  }
`;

export const DotWrapper = styled.div`
  margin-top: 6px;
  width: 100%;
  max-width: 316px;

  display: flex;
  justify-content: center;
  gap: 4px;

  > span.dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #aea9b1;

    &.active {
      background-color: var(--default);
    }
  }

  ${device.down.lg`
    margin-top: 0;
    max-width: 100%;
    position: absolute;
    top: 479px;
    left: 50%;
    transform: translateX(-50%);
  `}
`;
