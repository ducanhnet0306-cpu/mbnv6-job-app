import { useEffect, useState } from 'react';
import { OTPContainer, StyledOTPInput } from './style';
import { numberOnly } from '@/utils/common';
import { InputError } from '../form';

const OTPLength = 6;

const inputs = {
  input1: '',
  input2: '',
  input3: '',
  input4: '',
  input5: '',
  input6: ''
};

const OTPInput = ({ error, value, onChange, register, className }) => {
  const [inputValues, setInputValues] = useState(inputs);

  useEffect(() => {
    if (value && numberOnly(value) && value.length === OTPLength) {
      const newValues = {};
      for (let index = 0; index < OTPLength; index++) {
        newValues['input' + (index + 1)] = value[index] || '';
      }
      setInputValues(newValues);
    } else if (value === '') {
      setInputValues(inputs);
    }
  }, [value]);

  const getOtp = values =>
    Object.entries(values)
      .map(([key, value]) => value)
      .join('');

  const onValueChange = (inputId, value) => {
    if (isValidInput(value) || value == '') {
      setInputValues(prevInputValues => {
        const newValues = { ...prevInputValues, [inputId]: value };
        onChange(getOtp(newValues));
        return newValues;
      });
    }
  };

  const handleSubmit = () => {};

  const onPaste = pastedValue => {
    const values = {};
    let index = 0;
    for (const [key, value] of Object.entries(inputValues)) {
      values[key] = pastedValue.at(index++);
    }
    setInputValues(values);
    onChange(pastedValue);
  };

  const handleBackspace = (e, currentId, previousId) => {
    if (e.key === 'Backspace' && inputValues[currentId] === '') {
      if (previousId) {
        e.preventDefault();
        document.getElementById(previousId).focus();
      }
    }
  };

  const isValidInput = number => {
    const re = /^[0-9]$/;
    return re.test(number);
  };

  const hasError = !!error;

  return (
    <div>
      <OTPContainer
        id="OTPInputGroup"
        className={className}
        data-autosubmit="true"
        error={hasError}
      >
        <input type="hidden" {...register} />

        <Input
          id="input1"
          value={inputValues.input1}
          onValueChange={onValueChange}
          previousId={null}
          handleSubmit={handleSubmit}
          onPaste={onPaste}
          nextId="input2"
          onKeyDown={e => handleBackspace(e, 'input1', null)}
        />
        <Input
          id="input2"
          value={inputValues.input2}
          onValueChange={onValueChange}
          previousId="input1"
          handleSubmit={handleSubmit}
          onPaste={onPaste}
          nextId="input3"
          onKeyDown={e => handleBackspace(e, 'input2', 'input1')}
        />
        <Input
          id="input3"
          value={inputValues.input3}
          onValueChange={onValueChange}
          previousId="input2"
          handleSubmit={handleSubmit}
          onPaste={onPaste}
          nextId="input4"
          onKeyDown={e => handleBackspace(e, 'input3', 'input2')}
        />
        <Input
          id="input4"
          value={inputValues.input4}
          onValueChange={onValueChange}
          previousId="input3"
          handleSubmit={handleSubmit}
          onPaste={onPaste}
          nextId="input5"
          onKeyDown={e => handleBackspace(e, 'input4', 'input3')}
        />
        <Input
          id="input5"
          value={inputValues.input5}
          onValueChange={onValueChange}
          previousId="input4"
          handleSubmit={handleSubmit}
          onPaste={onPaste}
          nextId="input6"
          onKeyDown={e => handleBackspace(e, 'input5', 'input4')}
        />
        <Input
          id="input6"
          value={inputValues.input6}
          onValueChange={onValueChange}
          previousId="input5"
          handleSubmit={handleSubmit}
          onPaste={onPaste}
          onKeyDown={e => handleBackspace(e, 'input6', 'input5')}
        />
      </OTPContainer>

      {error && <InputError marginTop={8}>{error}</InputError>}
    </div>
  );
};

const Input = ({
  id,
  previousId,
  nextId,
  value,
  onValueChange,
  handleSubmit,
  placeholder = '-',
  onPaste,
  onKeyDown
}) => {
  const onChange = e => {
    const value = e.target.value;
    if (value === '') {
      onValueChange(id, value);
    } else {
      if (numberOnly(value)) {
        onValueChange(id, value);

        const next = document.getElementById(nextId);
        if (next) {
          next.select();
        } else {
          const inputGroup = document.getElementById('OTPInputGroup');
          if (inputGroup && inputGroup.dataset['autosubmit']) {
            handleSubmit();
          }
        }
      }
    }
  };

  const onValuePaste = e => {
    const value = e.clipboardData.getData('Text');
    if (value.length === OTPLength && numberOnly(value)) {
      onPaste(value);
    } else {
      e.preventDefault();
    }
  };

  return (
    <StyledOTPInput
      id={id}
      name={id}
      type="text"
      inputmode="numeric"
      pattern="[0-9]*"
      value={value}
      maxLength="1"
      onChange={onChange}
      placeholder={placeholder}
      onFocus={e => e.target.select()}
      onPaste={onValuePaste}
      onKeyDown={onKeyDown}
    />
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
