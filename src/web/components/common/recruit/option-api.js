import { ErrorSpan, InputPlaceholder, InputWrapper } from './style';
import { InputSelect } from '../form/input-select';
import { validationsPostings } from '@/utils/validation';
import Tooltip from '../tooltip';
import { useEffect, useState } from 'react';
import { Constant } from '@/resources';

export const OptionApi = props => {
  const { item, openOptions, errors, register, getValues, jobConfig } = props;

  // Value input render.
  const [value, setValue] = useState('');

  const formValue = getValues(item?.name);

  useEffect(() => {
    if (item.dataSources?.from === Constant.dataSources.job_config) {
      const options = jobConfig[item.dataSources.name] || [];
      if (item.multiple) {
        if (Array.isArray(formValue)) {
          const values =
            formValue.map(v => options.find(ele => ele.id === v)?.name) || [];
          setValue(values.join(', '));
        }
      } else {
        let value = options.find(ele => ele.id === formValue);
        setValue(value?.name || '');
      }
    }
  }, [formValue]);

  return (
    <div>
      <Tooltip title={item.tooltip}>
        <InputWrapper error={!!errors?.[item.name]}>
          <InputPlaceholder isShow={value != ''} error={!!errors?.[item.name]}>
            {item.label}
            {item.is_required && <span>*</span>}
          </InputPlaceholder>
          <InputSelect
            value={value}
            handleClick={() => openOptions(item)}
            arrowDown={true}
          />

          {errors?.[item.name] && (
            <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
          )}

          <input
            {...register(item.name, {
              ...validationsPostings(item, value)
            })}
            type="hidden"
          />
        </InputWrapper>
      </Tooltip>
    </div>
  );
};
