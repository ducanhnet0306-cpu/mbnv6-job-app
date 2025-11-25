import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const OTPInputContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 10px;
`;

const OTPInputItem = styled.input`
  outline: 0;
  width: 40px;
  height: 40px;
  border-radius: 4px;
  border: solid 1px #dddde3;
  text-align: center;
  color: #212325;
  margin: 0;
  font-size: 20px;
  line-height: 24px;

  &::placeholder {
    color: #b1b3b5;
  }
  &:focus {
    border: 1px solid var(--rug-light);
  }
`;

const OTPInputError = styled.div`
  display: flex;
  color: #bf1d28;
  font-size: 12px;
`;

const BACKSPACE = 8,
  LEFT_ARROW = 37,
  RIGHT_ARROW = 39,
  DELETE = 46;

const OTPInput = ({ length, error, onChange, register, disabledOTP }) => {
  const [otp, setOtp] = useState(Array(length).fill(''));
  const inputs = useRef([]);

  useEffect(() => {
    if (disabledOTP) setOtp(Array(length).fill(''));
  }, [disabledOTP]);

  const handleChange = (e, index) => {
    const { value } = e.target;
    if (value.match(/^\d$/)) {
      changeOtpAt(index, value);
      focusInput(index + 1);
    }
  };

  const changeOtpAt = (index, value) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    onChange(newOtp.join(''));
  };

  const focusInput = index => {
    if (index >= 0 && index < length) {
      try {
        inputs.current[index].focus();
      } catch {}
    }
  };

  const handleKeyDown = (e, index) => {
    switch (e.keyCode) {
      case BACKSPACE:
        e.preventDefault();
        changeOtpAt(index, '');
        focusInput(index - 1);
        break;
      case DELETE:
        e.preventDefault();
        changeOtpAt(index, '');
        break;
      case LEFT_ARROW:
        e.preventDefault();
        focusInput(index - 1);
        break;
      case RIGHT_ARROW:
        e.preventDefault();
        focusInput(index + 1);
        break;
      default:
        break;
    }
  };

  const handlePaste = (e, index) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData('text/plain')
      .replace(/[^\d]/g, '')
      .split('');

    if (!pastedData.join('').match(/^\d+$/)) {
      return '';
    }

    if (pastedData.length === length) {
      index = 0;
    }

    const newOtp = [...otp];
    for (let i = index, j = 0; i < length; i++, j++) {
      newOtp[i] = pastedData[j] || '';
    }
    setOtp(newOtp);
    onChange(newOtp.join(''));
    focusInput(index + pastedData.length - 1);
  };

  const hasError = !!error;

  useEffect(() => {
    const { current } = inputs;
    if (current.length > 0) {
      setTimeout(() => {
        current[0].focus();
      }, 200);
    }
  }, [inputs.current]);

  return (
    <>
      <OTPInputContainer>
        {otp.map((_, index) => (
          <OTPInputItem
            key={index}
            type="text"
            autoComplete="one-time-code"
            inputMode="numeric"
            maxLength="1"
            value={otp[index]}
            onChange={e => handleChange(e, index)}
            onKeyDown={e => handleKeyDown(e, index)}
            onPaste={e => handlePaste(e, index)}
            ref={el => (inputs.current[index] = el)}
            placeholder="-"
            disabled={disabledOTP}
          />
        ))}
      </OTPInputContainer>

      <input type="hidden" {...register} />
      {hasError ? <OTPInputError>{error}</OTPInputError> : null}
    </>
  );
};

OTPInput.propTypes = {};

OTPInput.defaultProps = {
  /** Callback sau khi nhập xong OTP. `callback(otp)`
   * @param otp - string
   */
  onComplete: () => void 0
};

export default OTPInput;
