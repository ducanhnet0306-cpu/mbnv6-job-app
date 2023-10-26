import React, { useEffect, useState } from 'react';
import { ErrorSpan, InputItemDetail, InputItemWrapper, Title } from './style';
import { Constant } from '@/resources';
import { useWatch } from 'react-hook-form';

export const InputItem = ({
  item,
  setValue,
  errors,
  register,
  hiddenFields,
  activeNoExperience,
  jobConfig,
  control,
  clearErrors
}) => {
  const [options, setOptions] = useState([]);

  const formValue = useWatch({ name: item.name, control });

  useEffect(() => {
    const dataSources = item.dataSources;
    let options = [];
    if (dataSources) {
      // Lấy option từ config.
      if (dataSources.from === Constant.dataSources.job_config) {
        options = jobConfig?.[dataSources.name] || [];
      }
    } else {
      options = item.options;
    }

    if (Object.values(hiddenFields).length > 0) {
      const hiddenIds = hiddenFields[item.name] || [];
      setOptions(options.filter(i => !hiddenIds.includes(i.id)));
    } else {
      setOptions(options);
    }
  }, [hiddenFields, jobConfig]);

  useEffect(() => {
    if (Object.values(activeNoExperience).length > 0) {
      setValue(
        Object.keys(activeNoExperience)[0],
        activeNoExperience.experience
      );
      clearErrors(Object.keys(activeNoExperience)[0]);
    }
  }, [activeNoExperience]);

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

  const getValidation = () => {
    const validation = {};

    if (item.is_required) {
      validation.validate = v =>
        (v !== '' && v !== undefined && v !== null) ||
        'Vui lòng chọn ' + (item.message || item.label);
    }

    return validation;
  };

  return (
    <div>
      <Title>
        <h3 className="label">
          {item.label} {item.is_required && <span className="required">*</span>}
        </h3>
      </Title>

      <InputItemWrapper error={!!errors?.[item.name]}>
        {options.map(child => (
          <InputItemDetail
            key={child.id}
            item={child}
            handleClick={() => handleClick(child)}
            active={getIsActive(child)}
          />
        ))}
      </InputItemWrapper>
      {errors?.[item.name] && (
        <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
      )}

      <input {...register(item.name, getValidation())} type="hidden" />
    </div>
  );
};
