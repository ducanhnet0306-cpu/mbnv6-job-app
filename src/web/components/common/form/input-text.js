import React, { useState } from 'react';
import { ErrorSpan, Input, InputPlaceholder, InputWrapper } from './style';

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
      <InputWrapper
        focused={focused}
        aria-invalid={!!errors[item.name]}
        id={item.name}
      >
        <InputPlaceholder
          isShow={inputValue != '' || focused}
          focused={focused}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <Input
          value={inputValue}
          onChange={e => handleChangeValue(e.target.value)}
          onBlur={() => setFocused(false)}
          onFocus={() => setFocused(true)}
        />
        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
      </InputWrapper>
    </>
  );
};
