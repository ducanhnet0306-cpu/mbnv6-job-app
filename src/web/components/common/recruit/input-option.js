import React, { useEffect } from 'react';
import { ErrorSpan, InputPlaceholder, InputWrapper } from './style';
import { InputSelect } from '../form/input-select';
import { validationsPostings } from '@/utils/validation';

export const InputOption = props => {
  const {
    item,
    openOptions,
    errors,
    inputValue,
    setInputValue,
    valueForm,
    register
  } = props;

  useEffect(() => {
    let value = item.options?.find(ele => ele.id == valueForm);
    if (value) {
      setInputValue(value.name);
    }
  }, [item]);

  return (
    <>
      <InputWrapper error={!!errors?.[item.name]}>
        <InputPlaceholder
          isShow={inputValue != ''}
          error={!!errors?.[item.name]}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <InputSelect
          value={inputValue}
          handleClick={() => openOptions(item)}
          arrowDown={true}
        />

        {errors?.[item.name] && (
          <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
        )}

        <input
          {...register(item.name, { ...validationsPostings(item, inputValue) })}
          type="hidden"
        />
      </InputWrapper>
    </>
  );
};
