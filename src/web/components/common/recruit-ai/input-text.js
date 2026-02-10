import { useState } from 'react';
import {
  ErrorSpan,
  Input,
  InputPlaceholder,
  StyledInput,
  SpecialLabel,
  InputWrapper,
  SatisfiedRequired,
  WrapperCloseButton
} from './style';
import { commonValidations, validationsFullName } from '@/utils/validation';
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import { Constant } from '@/resources';
import { getErrorsInputGroup, numberOnly } from '@/utils/common';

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
  showRequired: true,
  isPhone: false
};

const InputText = props => {
  const {
    item,
    errors,
    onKeyDown,
    showRequired,
    control,
    watch,
    setValue,
    clearErrors,
    trigger,
    isPhone,
    validations
  } = props;

  const [focused, setFocused] = useState(false);

  const showPlaceholder = value => value !== '' || focused;
  const itemWithGroup = item?.name?.split('.');

  const getDisabled = value => {
    let disabled = false;
    if (
      (item.disabledWhenHasValue && value) ||
      (item.disabledWhenHasValue && item?.valueEmpty)
    ) {
      disabled = true;
    }
    return disabled;
  };

  const getRules = () => {
    if (validations) {
      return typeof validations === 'function' ? validations() : validations;
    }
    return item.name === Constant.posting.full_name
      ? validationsFullName()
      : commonValidations(item);
  };

  const RenderErrorGroup = () => {
    const fieldError = getErrorsInputGroup(errors, itemWithGroup);
    return <ErrorSpan>{fieldError?.message}</ErrorSpan>;
  };

  const onChange = e => {
    if (item?.name === 'phone' && isPhone) {
      setValue(item.name, numberOnly(e.target.value));
    } else {
      setValue(item.name, e.target.value);
    }
    clearErrors(item.name);
    trigger(item.name);
  };

  const onClose = () => {
    setValue(item.name, '');
  };

  return (
    <div>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}

      <Controller
        control={control}
        name={item.name}
        defaultValue=""
        rules={getRules()}
        render={({ field }) => {
          return (
            <InputWrapper width={item?.custom_width ?? ''}>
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
                  {showRequired && item.is_required && <span>*</span>}
                </InputPlaceholder>
                <Input
                  {...field}
                  value={field.value || ''}
                  onBlur={() => setFocused(false)}
                  onFocus={() => setFocused(true)}
                  maxLength={item.max_length}
                  disabled={getDisabled(field.value)}
                  onKeyDown={onKeyDown}
                  name={item.name}
                  onChange={e => onChange(e)}
                  capitalize={item?.capitalize}
                />

                {item?.icon_close &&
                  watch(item.name) != '' &&
                  !getDisabled(field.value) && (
                    <WrapperCloseButton>
                      <div className="button-close" onClick={onClose}>
                        <img
                          src="/icons/24/x-button.svg"
                          alt="close"
                          width={24}
                          height={24}
                        />
                      </div>
                    </WrapperCloseButton>
                  )}
              </StyledInput>

              {!watch(item.name) && item.satisfiedRequired && (
                <SatisfiedRequired />
              )}

              {itemWithGroup?.length > 0 ? (
                <RenderErrorGroup />
              ) : (
                <>
                  {errors[item.name] && (
                    <ErrorSpan>{errors[item.name].message}</ErrorSpan>
                  )}
                </>
              )}
            </InputWrapper>
          );
        }}
      />
    </div>
  );
};

InputText.propTypes = propTypes;
InputText.defaultProps = defaultProps;

export default InputText;
export { InputText };
