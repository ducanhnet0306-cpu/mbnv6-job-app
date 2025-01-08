import {
  ErrorSpan,
  InputPlaceholder,
  StyledInput,
  SatisfiedRequired,
  InputWrapper,
  SpecialLabel
} from './style';
import { InputSelect } from '../form/input-select';
import { validationsPostings } from '@/utils/validation';
import Tooltip from '../tooltip';
import { useEffect, useState } from 'react';
import { Constant } from '@/resources';

const experienceId = 601;

export const OptionApi = props => {
  const {
    item,
    openOptions,
    errors,
    register,
    getValues,
    jobConfig,
    disabledItem
  } = props;

  // Value input render.
  const [value, setValue] = useState('');

  const formValue = getValues(item?.name);

  useEffect(() => {
    if (item.dataSources?.from === Constant.dataSources.job_config) {
      const options = jobConfig?.[item.dataSources.name] || [];
      if (item.multiple) {
        if (Array.isArray(formValue)) {
          const values =
            formValue.map(v => options.find(ele => ele.id === v)?.name) || [];
          setValue(values.join(', '));
        } else {
          setValue('');
        }
      } else {
        let value = options.find(ele => ele.id === formValue);
        setValue(value?.name || '');
      }
    }
  }, [formValue]);

  const disableField =
    disabledItem?.disable && disabledItem?.names?.includes(item.name);

  return (
    <div>
      {item.specialLabel && <SpecialLabel>{item.specialLabel}</SpecialLabel>}
      <Tooltip title={item.tooltip}>
        <InputWrapper>
          <StyledInput
            error={!!errors?.[item.name]}
            className={disableField || item.disabled ? 'disable' : ''}
          >
            <InputPlaceholder
              isShow={value != ''}
              error={!!errors?.[item.name]}
              isDisable={disableField || item.disabled}
            >
              {item.label}
              {item.is_required} {item?.show_required && <span>*</span>}
            </InputPlaceholder>

            <InputSelect
              value={value}
              handleClick={() => openOptions(item)}
              arrowDown
              isDisable={disableField || item.disabled}
            />

            <input
              {...register(item.name, {
                ...validationsPostings(item, value)
              })}
              aria-hidden="true"
              tabIndex={-1}
              className="hidden-input"
              readOnly
            />
          </StyledInput>

          {!value && item.satisfiedRequired && <SatisfiedRequired />}

          {errors?.[item.name] && (
            <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
          )}
        </InputWrapper>
      </Tooltip>
    </div>
  );
};
