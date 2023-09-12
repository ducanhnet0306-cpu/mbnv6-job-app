import React from 'react';
import { ErrorSpan, InputItemDetail, InputItemWrapper, Title } from './style';

export const InputItem = props => {
  const { item, setValue, errors } = props;

  //** Functions */
  const handleClick = value => {
    setValue(item.name, value, { shouldValidate: true });
  };

  return (
    <>
      <Title>
        <h3 className="label">{item.label}</h3>
      </Title>
      <InputItemWrapper>
        {item.options.map(child => (
          <InputItemDetail
            key={child.id}
            item={child}
            handleClick={() => handleClick(child.id)}
          />
        ))}

        {errors[item.name] && (
          <ErrorSpan>{errors[item.name].message}</ErrorSpan>
        )}
      </InputItemWrapper>
    </>
  );
};
