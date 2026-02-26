import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';
import { validationPhone } from '@/utils/validations/validation-phone';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Input } from '../common/form';
import { numberOnly } from '@/utils/common';

export const LoginWrapper = styled.div`
  display: flex;
  padding: 24px;
  position: relative;
  flex-direction: column;
  gap: 16px;
  justify-content: space-between;
  height: 650px;

  ${device.down.lg`
    padding: 16px;
    height: 100%;
    background: url('/images/login/bg-login-mobile.png') center center no-repeat;
    background-size: cover;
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
  width: 100%;

  ${device.down.lg`
    margin-top: 4px;
  `}
`;

export const PhoneStep = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  > div {
    margin-top: 0;
  }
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
  font-size: 14px;
  line-height: 21px;
  color: #0671ca;
  margin-top: 24px;
`;

export const HighlightPhone = styled.span`
  color: #078959;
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
  .otp-input {
    justify-content: space-between;
  }

  .label {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #27272a;

    margin-bottom: 4px;
  }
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

export const PasswordWrapper = styled.div`
  display: flex;
  flex-direction: column;

  > div {
    margin-top: 0;
  }
`;

export const ForgotPasswordWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  > span {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
    cursor: pointer;
  }
  margin-top: 8px !important;
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ActionWrapper = styled.div`
  display: flex;
  gap: 16px;
  justify-content: space-between;
  align-items: center;

  > span {
    font-size: 15px;
    line-height: 22px;
  }

  > img {
    cursor: pointer;
  }
`;

export const Title = styled.div`
  color: #000;
  font-size: 20px;
  font-weight: 600;
  line-height: 30px;
`;

export const SubTitle = styled.div`
  color: #000;
  font-size: 14px;
  line-height: 21px;
`;

export const ContentForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const PhoneWrapper = styled(ContentForm)``;

export const LoginByGoogle = styled.div`
  width: 100%;
  display: flex;
  padding: 8px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  cursor: pointer;

  > span {
    color: #212325;
    text-align: center;
    font-size: 15px;
    font-weight: 600;
    line-height: 22px;
  }
`;

export const AnotherLogin = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 16px;
  color: #b1b3b5;
  margin: 0 73px;
  hr {
    flex-grow: 1;
    border-top: 1px solid #b1b3b5;
    border-bottom: none;
    width: 80px;
  }
  span {
    padding: 0 16px;
  }
`;

export const FooterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  span {
    font-size: 14px;
    line-height: 21px;

    a {
      color: #0671ca;
    }
  }
`;

export const LogoWrapper = styled.div`
  display: flex;
  gap: 46px;
  align-items: center;
  justify-content: center;

  > img {
    cursor: pointer;
  }

  .mbn {
    width: 80px;
    height: 12px;
  }

  .vln {
    width: 70px;
    height: 12px;
  }

  .mogi {
    width: 40px;
    height: 12px;
  }

  ${device.down.lg`
    .mbn {
      width: 93px;
      height: 16px;
    }

    .vln {
      width: 93px;
      height: 16px;
    }

    .mogi {
      width: 48px;
      height: 16px;
    }
  `}
`;

const staticUrl = process.env.NEXT_PUBLIC_STATIC_URL;

const resourceIconForm = {
  eye: staticUrl + '/icons/eye.svg',
  eyeClose: staticUrl + '/icons/eye-close.svg'
};

const InputGroupItem = styled.div`
  position: relative;
  margin-top: 24px;

  input {
    font-size: 14px;
    height: 40px !important;
  }

  ${device.down.md`
    margin-top: 16px;
    input { font-size: 16px; }
  `}
`;

const InputPlaceholder = styled.span`
  position: absolute;
  ${props =>
    props.$show
      ? css`
          left: 0;
          top: 3px;
          padding: 1px 6px;
          border-radius: 4px;
          background: #fff;
          line-height: 12px;
          font-size: 12px;
          color: #b1b3b5;
          ${props.disabled ? 'cursor: not-allowed;' : ''}
        `
      : css`
          left: 0;
          top: 22px;
          font-size: 14px;
          line-height: 21px;
        `}
  ${props => (props.$focused ? 'color: #52ABF4;' : '')}
  ${props => (props.error ? 'color: #C8152B;' : '')}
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

const LabelError = styled.span`
  color: var(--state-negative);
  font-size: 12px;
  line-height: 18px;
  display: flex;
  align-items: center;
  padding: 4px 0 0;
  ${props => (props.floatLeft ? 'float: left;' : '')}
  &:empty {
    display: none;
  }
`;

const InputWithIconStyled = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  input {
    margin-bottom: 0px;
  }
`;

const InputWithIconLeftStyled = styled(InputWithIconStyled)`
  input {
    padding-left: 36px;
  }
  span {
    left: 0;
  }
`;

const InputWithIconRightStyled = styled(InputWithIconStyled)`
  input {
    padding-right: 36px;
  }
  span {
    right: 0;
    top: ${props => props.top || 'unset'};
    ${props => props?.height && `height: ${props.height};`}
  }
`;

const InputWithIcon = props => {
  const show = () => {
    switch (props.iconPosition) {
      case 'left':
        return (
          <InputWithIconLeftStyled {...props}>
            {props.children}
          </InputWithIconLeftStyled>
        );
      case 'right':
        return (
          <InputWithIconRightStyled {...props}>
            {props.children}
          </InputWithIconRightStyled>
        );
    }
  };
  return <>{show()}</>;
};

const InputIconStyled = styled.span`
  display: flex;
  width: 36px;
  height: 100%;
  align-items: center;
  justify-content: center;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 16px;
  position: absolute;
  cursor: pointer;
  ${props => (props.url ? `background-image: url(${props.url});` : '')}

  &.r2 {
    right: 36px;
  }
  &.l2 {
    left: 36px;
  }
  ${props => (props?.visible ? null : `display: none;`)}
`;

const InputIcon = props => {
  return (
    <InputIconStyled {...props} url={resourceIconForm[props.$iconStyle]} />
  );
};

InputIcon.propTypes = {
  visible: PropTypes.bool,
  $iconStyle: PropTypes.string
};

InputIcon.defaultProps = {
  visible: true,
  $iconStyle: ''
};

export const InputPhone = props => {
  const {
    register,
    getValues,
    setValue,
    setFocus,
    errors,
    autoFill,
    trigger,
    validationCustom = null
  } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [focused, setFocused] = useState(false);
  const [validation, setValidation] = useState(validationPhone);
  const field = 'phone';

  const clearPhone = () => {
    setValue(field, '');
    setFocus(field);
  };

  const getPhone = () => getValues(field);

  const showPlaceholder = () => {
    return autoFill || focused || !!getPhone();
  };

  useEffect(() => {
    try {
      if (!isMobile) {
        setFocus(field);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (validationCustom) {
      setValidation(validationCustom);
    } else {
      setValidation(validationPhone);
    }
  }, [validationCustom]);

  return (
    <InputGroupItem>
      <InputPlaceholder
        $show={showPlaceholder()}
        $focused={focused}
        error={!!errors.phone}
      >
        Nhập số điện thoại để tiếp tục <span>*</span>
      </InputPlaceholder>
      <InputWithIcon iconPosition="right">
        <Input
          {...register(field, {
            ...validation,
            onChange: e => setValue(field, numberOnly(e.target.value))
          })}
          type="tel"
          id={field}
          name={field}
          maxLength="10"
          aria-invalid={!!errors.phone}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            if (getValues(field)) {
              trigger(field);
            }
          }}
          autoComplete="off"
        />
        <InputIcon
          $iconStyle="clear"
          onClick={clearPhone}
          visible={!!getPhone()}
        />
      </InputWithIcon>
      {errors.phone && <LabelError>{errors.phone.message}</LabelError>}
    </InputGroupItem>
  );
};
