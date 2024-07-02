import React, { useState } from 'react';
import {
  ErrorSpan,
  InputPlaceholder,
  InputWrapper,
  SpecialLabel,
  StyledInput,
  StyledInputNumber
} from './style';
import { commonValidations } from '@/utils/validation';
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';

const propTypes = {
  item: PropTypes.object,
  /** `react-hook-form` errors. */
  errors: PropTypes.object,
  maxLength: PropTypes.number,
  disabled: PropTypes.bool,
  onKeyDown: PropTypes.func
};

const defaultProps = {
  item: { label: '', name: 'input' },
  errors: {},
  showRequired: true
};

const InputNumber = ({ item, errors, control, clearErrors, trigger }) => {
  const [focused, setFocused] = useState(false);

  const showPlaceholder = value => value !== '' || focused;

  return (
    <div>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}

      <Controller
        control={control}
        name={item.name}
        defaultValue=""
        rules={commonValidations(item)}
        render={({ field: { onChange, value, ref } }) => (
          <InputWrapper>
            <StyledInput
              focused={focused}
              aria-invalid={!!errors[item.name]}
              id={item.name}
            >
              <InputPlaceholder
                isShow={showPlaceholder(value)}
                focused={focused}
              >
                {showPlaceholder(value)
                  ? item.placeholder || item.label
                  : item.label}
                {item.is_required && <span>*</span>}
              </InputPlaceholder>
              <StyledInputNumber
                decimalSeparator=","
                thousandSeparator="."
                displayType="input"
                type="tel"
                allowNegative={false}
                onValueChange={(v, s) => {
                  onChange(v.value);
                  clearErrors(item.name);
                  trigger(item.name);
                }}
                value={value}
                getInputRef={ref}
                valueIsNumericString={false}
                onBlur={() => setFocused(false)}
                onFocus={() => setFocused(true)}
              />

              {errors[item.name] && (
                <ErrorSpan>{errors[item.name].message}</ErrorSpan>
              )}
            </StyledInput>
          </InputWrapper>
        )}
      />
    </div>
  );
};

InputNumber.propTypes = propTypes;
InputNumber.defaultProps = defaultProps;

export default InputNumber;
export { InputNumber };
