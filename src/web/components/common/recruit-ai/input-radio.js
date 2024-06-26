import { Controller } from 'react-hook-form';
import styled from 'styled-components';
import { ErrorSpan } from './style';
import { useEffect, useState } from 'react';
import { object } from 'prop-types';
import { Constant } from '@/resources';

const RadioWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.span`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;

  .required {
    color: #bf1d28;
  }
`;

const OptionWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #212325;
`;

const Radio = styled.input.attrs({ type: 'radio' })`
  width: 20px;
  height: 20px;
  border: solid 1px;
  border-radius: 50%;
  border-color: ${props => (props.checked ? 'var(--default)' : '#dadcdf')};
  display: grid;
  place-content: center;
  cursor: pointer;

  &:checked:before {
    content: '';
    width: 12px;
    height: 12px;
    background: var(--default);
    border-radius: 50%;
  }
`;

const WrapperOptions = styled.div`
  display: flex;
  flex-direction: ${props => (props.direction ? 'column' : 'row')};
  flex-wrap: wrap;
  gap: 16px;
`;

const InputRadio = ({
  item,
  control,
  errors,
  register,
  jobConfig,
  setValue
}) => {
  const {
    label,
    name,
    is_required,
    message,
    options,
    dataSources,
    defaultValue
  } = item;
  const [optionsData, setOptionsData] = useState([]);

  useEffect(() => {
    if (dataSources) {
      let options = [];
      if (dataSources) {
        // Lấy option từ config.
        if (dataSources.from === Constant.dataSources.job_config) {
          options = jobConfig?.[dataSources.name] || [];
        }
      } else {
        options = item.options;
      }
      setOptionsData(options);
    } else {
      setOptionsData(options);
    }
  }, [jobConfig, dataSources, item.options, options]);

  /* set default value  */
  useEffect(() => {
    const { defaultValue } = item;
    if (Object.hasOwn(item, 'defaultValue')) {
      setValue(item.name, defaultValue);
    }
  }, [item, setValue]);

  const onChange = (field, option) => {
    if (option.hasOwnProperty('value')) {
      field.onChange(option.value);
    } else {
      field.onChange(option.id);
    }
  };

  const getChecked = (formValue, option) => {
    if (option.hasOwnProperty('value')) {
      return option.value === formValue;
    } else {
      return option.id === formValue;
    }
  };

  const getValidation = () => {
    const validation = {};

    if (is_required) {
      validation.validate = v =>
        (v !== '' && v !== undefined && v !== null) ||
        'Vui lòng chọn ' + (message || label);
    }

    return validation;
  };

  return (
    <RadioWrapper>
      <Label>
        {label}{' '}
        {is_required && label !== '' && <span className="required">*</span>}
      </Label>
      <WrapperOptions direction={item?.direction ?? ''}>
        {optionsData.map(option => (
          <OptionWrapper key={option.id}>
            <Controller
              name={name}
              control={control}
              render={({ field }) => (
                <Radio
                  {...field}
                  type="radio"
                  onChange={() => onChange(field, option)}
                  checked={getChecked(field.value, option)}
                />
              )}
            />

            <span>{option.name}</span>
          </OptionWrapper>
        ))}
      </WrapperOptions>

      {errors?.[name] && <ErrorSpan>{errors?.[name].message}</ErrorSpan>}

      <input {...register(name, getValidation())} type="hidden" />
    </RadioWrapper>
  );
};

export { InputRadio };
