import { Controller } from 'react-hook-form';
import styled from 'styled-components';
import { ErrorSpan } from './style';

const RadioWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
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

const InputRadio = ({
  label,
  name,
  control,
  options,
  item,
  errors,
  register
}) => {
  const onChange = (field, option) => {
    if (option.hasOwnProperty('value')) {
      field.onChange(option.value);
    } else {
      field.onChange(option.id);
    }
  };

  console.log('item: ', item);

  const getChecked = (formValue, option) => {
    if (option.hasOwnProperty('value')) {
      return option.value === formValue;
    } else {
      return option.id === formValue;
    }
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
    <RadioWrapper>
      <Label>
        {label} {item?.is_required && <span className="required">*</span>}
      </Label>
      {options.map(option => (
        <OptionWrapper key={option.id}>
          <Controller
            name={name}
            control={control}
            render={({ field }) => (
              <Radio
                {...field}
                type="radio"
                onChange={() => onChange(field, option)}
                check={getChecked(field.value, option)}
              />
            )}
          />

          <span>{option.name}</span>
        </OptionWrapper>
      ))}

      {errors?.[item.name] && (
        <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
      )}

      <input {...register(item.name, getValidation())} type="hidden" />
    </RadioWrapper>
  );
};

export { InputRadio };
