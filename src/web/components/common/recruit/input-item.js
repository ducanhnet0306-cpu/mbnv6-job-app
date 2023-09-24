import React, { useEffect, useState } from 'react';
import { ErrorSpan, InputItemDetail, InputItemWrapper, Title } from './style';
import { validationsPostings } from '@/utils/validation';

export const InputItem = props => {
  const {
    item,
    setValue,
    errors,
    register,
    valueForm,
    inputValue,
    setInputValue
  } = props;

  const [activeId, setActiveId] = useState(-1);

  useEffect(() => {
    let value = item.options.find(ele => ele.id == valueForm);
    if (value) {
      setInputValue(value.name);
    }
  }, [item]);

  useEffect(() => {
    setActiveId(valueForm);
  }, [valueForm]);

  //** Functions */
  const handleClick = value => {
    setValue(item.name, value, { shouldValidate: true });
    setActiveId(value);
  };

  return (
    <div>
      <Title>
        <h3 className="label">{item.label}</h3>
      </Title>
      <InputItemWrapper error={!!errors[item.name]}>
        {item.options.map(child => (
          <InputItemDetail
            key={child.id}
            item={child}
            handleClick={() => handleClick(child.id)}
            active={activeId === child.id}
          />
        ))}
      </InputItemWrapper>
      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}

      <input
        {...register(item.name, { ...validationsPostings(item, inputValue) })}
        type="hidden"
      />
    </div>
  );
};
