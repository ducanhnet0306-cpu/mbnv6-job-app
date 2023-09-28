import React, { useEffect, useState } from 'react';
import { ErrorSpan, InputItemDetail, InputItemWrapper, Title } from './style';
import { commonValidations } from '@/utils/validation';

export const InputItem = ({
  item,
  setValue,
  errors,
  register,
  hiddenFields,
  getValues
}) => {
  const [options, setOptions] = useState([]);

  const formValue = getValues(item.name);

  useEffect(() => {
    if (hiddenFields) {
      const hiddenIds = hiddenFields[item.name] || [];
      setOptions(item.options.filter(i => !hiddenIds.includes(i.id)));
    } else {
      setOptions(item.options);
    }
  }, [hiddenFields]);

  const handleClick = selectedItem => {
    const formValue = selectedItem.hasOwnProperty('value')
      ? selectedItem.value
      : selectedItem.id;
    setValue(item.name, formValue, {
      shouldValidate: true
    });
  };

  const getIsActive = item => {
    if (item.hasOwnProperty('value')) return item.value === formValue;

    return item.id === formValue;
  };

  return (
    <div>
      <Title>
        <h3 className="label">
          {item.label} {item.is_required && <span className="required">*</span>}
        </h3>
      </Title>

      <InputItemWrapper error={!!errors[item.name]}>
        {options.map(child => (
          <InputItemDetail
            key={child.id}
            item={child}
            handleClick={() => handleClick(child)}
            active={getIsActive(child)}
          />
        ))}
      </InputItemWrapper>
      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}

      <input {...register(item.name, commonValidations(item))} type="hidden" />
    </div>
  );
};
