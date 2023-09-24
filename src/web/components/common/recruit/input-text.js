import React, { useState } from 'react';
import {
  ErrorSpan,
  Input,
  InputPlaceholder,
  InputWrapper,
  SpecialLabel
} from './style';
import { validationsPostings } from '@/utils/validation';
import PropTypes from 'prop-types';

const propTypes = {
  item: PropTypes.object,
  /** `react-hook-form` errors. */
  errors: PropTypes.object,
  setValue: PropTypes.func,
  inputValue: PropTypes.string,
  setInputValue: PropTypes.func,
  maxLength: PropTypes.number,
  disabled: PropTypes.bool,
  onKeyDown: PropTypes.func,
  register: PropTypes.func.isRequired,
  /** validation cho input. */
  validation: PropTypes.func,
  /** Case không muốn hiển thị `*` cho trường required.
   * @default true
   */
  showRequired: PropTypes.bool
};

const defaultProps = {
  item: { label: '', name: 'input' },
  errors: {},
  setValue: () => void 0,
  inputValue: '',
  validation: validationsPostings,
  showRequired: true
};

const InputText = props => {
  const {
    item,
    errors,
    inputValue,
    setInputValue,
    maxLength,
    disabled,
    onKeyDown,
    setValue,
    register,
    validation,
    showRequired
  } = props;

  const [focused, setFocused] = useState(false);

  /** Functions */
  const handleChangeValue = value => {
    setValue(item.name, value, { shouldValidate: true });
    setInputValue(value);
  };

  const isHaveRegister =
    register &&
    register(item.name, {
      ...validation(item, inputValue),
      onChange: e => handleChangeValue(e.target.value)
    });

  const showPlaceholder = inputValue !== '' || focused;

  return (
    <>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}

      <InputWrapper
        focused={focused}
        aria-invalid={!!errors[item.name]}
        id={item.name}
      >
        <InputPlaceholder isShow={showPlaceholder} focused={focused}>
          {showPlaceholder ? item.placeholder || item.label : item.label}
          {showRequired && item.is_required && <span>*</span>}
        </InputPlaceholder>
        <Input
          value={inputValue}
          {...isHaveRegister}
          onBlur={() => setFocused(false)}
          onFocus={() => setFocused(true)}
          maxLength={item.max_length}
          disabled={disabled}
          onKeyDown={onKeyDown}
        />
        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
      </InputWrapper>
    </>
  );
};

InputText.propTypes = propTypes;
InputText.defaultProps = defaultProps;

export default InputText;
export { InputText };
