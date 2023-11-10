import React, { useEffect, useState } from 'react';
import {
  ErrorSpan,
  Input,
  InputNumberWrapper,
  InputPlaceholder,
  InputWrapper,
  SpecialLabel
} from './style';
import { commonValidations } from '@/utils/validation';
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { NumericFormat } from 'react-number-format';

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

const InputNumber = ({ item, errors, control }) => {
  const [focused, setFocused] = useState(false);

  const showPlaceholder = value => value !== '' || focused;

  console.log('focused :>> ', focused);

  return (
    <>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}

      <Controller
        control={control}
        name={item.name}
        defaultValue=""
        rules={commonValidations(item)}
        render={({ field: { onChange, value, ref } }) => (
          <InputNumberWrapper
            focused={focused}
            aria-invalid={!!errors[item.name]}
            id={item.name}
          >
            <InputPlaceholder isShow={showPlaceholder(value)} focused={focused}>
              {showPlaceholder(value)
                ? item.placeholder || item.label
                : item.label}
              {item.is_required && <span>*</span>}
            </InputPlaceholder>
            <NumericFormat
              className="input"
              decimalSeparator=","
              thousandSeparator="."
              displayType="input"
              type="tel"
              allowNegative={false}
              onValueChange={(v, s) => onChange(v.value)}
              value={value}
              getInputRef={ref}
              valueIsNumericString={false}
              onBlur={() => setFocused(false)}
              onFocus={() => setFocused(true)}
            />

            {errors[item.name] && (
              <ErrorSpan>{errors[item.name].message}</ErrorSpan>
            )}
          </InputNumberWrapper>
        )}
      />
    </>
  );
};

InputNumber.propTypes = propTypes;
InputNumber.defaultProps = defaultProps;

export default InputNumber;
export { InputNumber };
