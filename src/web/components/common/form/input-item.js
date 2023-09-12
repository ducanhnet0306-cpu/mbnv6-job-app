import React, { useEffect, useState } from 'react';
import { ErrorSpan, InputItemDetail, InputItemWrapper, Title } from './style';
import { validationsPostings } from './../../../utils/validation';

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

  const [isIndex, setIsIndex] = useState(-1);

  useEffect(() => {
    let value = item.options.find(ele => ele.id == valueForm);
    if (value) {
      setInputValue(value.name);
    }
  }, [item]);

  //** Functions */
  const handleClick = (value, index) => {
    setValue(item.name, value, { shouldValidate: true });
    setIsIndex(index);
  };

  return (
    <>
      <Title>
        <h3 className="label">{item.label}</h3>
      </Title>
      <InputItemWrapper error={!!errors[item.name]}>
        {item.options.map((child, index) => (
          <InputItemDetail
            key={child.id}
            item={child}
            handleClick={() => handleClick(child.id, index)}
            active={isIndex == index ? true : false}
          />
        ))}
      </InputItemWrapper>
      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}

      <input
        {...register(item.name, { ...validationsPostings(item, inputValue) })}
        type="hidden"
      />
    </>
  );
};
