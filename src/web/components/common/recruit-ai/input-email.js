import React, { useState } from 'react';
import {
  ErrorSpan,
  Input,
  InputPlaceholder,
  StyledInput,
  SpecialLabel,
  InputWrapper,
  SatisfiedRequired
} from './style';
import { validationsEmail } from '@/utils/validation';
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

const InputEmail = props => {
  const { item, errors, onKeyDown, showRequired, control, watch, register } =
    props;

  const [focused, setFocused] = useState(false);

  const showPlaceholder = value => value !== '' || focused;

  const getDisabled = value => {
    let disabled = false;
    if (item.disabledWhenHasValue && value) {
      disabled = true;
    }
    return disabled;
  };

  return (
    <div>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}

      <Controller
        control={control}
        name={item.name}
        defaultValue=""
        rules={{
          ...validationsEmail()
        }}
        render={({ field }) => (
          <InputWrapper>
            <StyledInput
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
                {item.is_required && <span className="required">*</span>}
                {showRequired}
              </InputPlaceholder>
              <Input
                {...field}
                onBlur={() => setFocused(false)}
                onFocus={() => setFocused(true)}
                maxLength={item.max_length}
                disabled={getDisabled(field.value)}
                onKeyDown={onKeyDown}
                name={item.name}
              />
            </StyledInput>

            {!watch(item.name) && item.satisfiedRequired && (
              <SatisfiedRequired />
            )}

            {errors[item.name] && (
              <ErrorSpan>{errors[item.name].message}</ErrorSpan>
            )}
          </InputWrapper>
        )}
      />
    </div>
  );
};

InputEmail.propTypes = propTypes;
InputEmail.defaultProps = defaultProps;

export { InputEmail };
