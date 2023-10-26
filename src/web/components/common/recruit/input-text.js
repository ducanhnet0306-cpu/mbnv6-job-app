import React, { useEffect, useState } from 'react';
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
import { useAppContext } from '@/context';
import { Constant } from '@/resources';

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
  const { item, errors, onKeyDown, showRequired, control } = props;

  const {
    state: {
      user: { self, authorized }
    }
  } = useAppContext();

  const [focused, setFocused] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (item.name === Constant.input_type.phone && self.phone) {
      setVerified(true);
    }
  }, [self]);

  const showPlaceholder = value => value !== '' || focused;

  const getDisabled = value => {
    let disabled = false;
    if (item.disabledWhenHasValue && value) {
      disabled = true;
    }
    return disabled;
  };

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
            className={getDisabled(field.value) && 'disable'}
          >
            <InputPlaceholder
              isShow={showPlaceholder(field.value)}
              focused={focused}
            >
              {showPlaceholder(field.value)
                ? item.placeholder || item.label
                : item.label}
              {showRequired && item.is_required && <span>*</span>}
              {item.name == Constant.input_type.phone && verified && (
                <span className="verified">Đã xác thực</span>
              )}
            </InputPlaceholder>
            <Input
              {...field}
              onBlur={() => setFocused(false)}
              onFocus={() => setFocused(true)}
              maxLength={item.max_length}
              disabled={getDisabled(field.value)}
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
