import React, { useState } from 'react';
import {
  ErrorSpan,
  InputTextPlaceholder,
  InputTextWrapper,
  InputTypeText
} from './style';

export const InputText = props => {
  const { item, errors, setValue, inputValue, setInputValue } = props;

  const [focused, setFocused] = useState(false);

  /** Functions */
  const handleChangeValue = value => {
    setValue(item.name, value, { shouldValidate: true });
    setInputValue(value);
  };
  return (
    <>
      <InputTextWrapper
        focused={focused}
        aria-invalid={!!errors[item.name]}
        id={item.name}
      >
        <InputTextPlaceholder
          isShow={inputValue != '' || focused}
          focused={focused}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputTextPlaceholder>
        <InputTypeText
          value={inputValue}
          onChange={e => handleChangeValue(e.target.value)}
          onBlur={() => setFocused(false)}
          onFocus={() => setFocused(true)}
        />
        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
      </InputTextWrapper>
    </>
  );
};
