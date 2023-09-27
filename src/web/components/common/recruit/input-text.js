import React, { useState } from 'react';
import {
  ErrorSpan,
  Input,
  InputPlaceholder,
  InputWrapper,
  SpecialLabel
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
  onKeyDown: PropTypes.func,
  /** Case không muốn hiển thị `*` cho trường required.
   * @default true
   */
  showRequired: PropTypes.bool
};

const defaultProps = {
  item: { label: '', name: 'input' },
  errors: {},
  showRequired: true
};

const InputText = props => {
  const { item, errors, disabled, onKeyDown, showRequired, control } = props;

  const [focused, setFocused] = useState(false);

  const showPlaceholder = value => value !== '' || focused;

  return (
    <>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}

      <Controller
        control={control}
        name={item.name}
        defaultValue=""
        rules={commonValidations(item)}
        render={({ field }) => (
          <InputWrapper
            focused={focused}
            aria-invalid={!!errors[item.name]}
            id={item.name}
          >
            <InputPlaceholder
              isShow={showPlaceholder(field.value)}
              focused={focused}
            >
              {showPlaceholder(field.value)
                ? item.placeholder || item.label
                : item.label}
              {showRequired && item.is_required && <span>*</span>}
            </InputPlaceholder>
            <Input
              {...field}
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
        )}
      />
    </>
  );
};

InputText.propTypes = propTypes;
InputText.defaultProps = defaultProps;

export default InputText;
export { InputText };
