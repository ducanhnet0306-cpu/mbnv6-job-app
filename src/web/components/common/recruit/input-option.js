import { ErrorSpan, InputPlaceholder, InputWrapper } from './style';
import { InputSelect } from '../form/input-select';
import { validationsPostings } from '@/utils/validation';
import { useWatch } from 'react-hook-form';

export const InputOption = ({
  item,
  openOptions,
  errors,
  register,
  control
}) => {
  const formValue = useWatch({ name: item.name, control }) || '';

  return (
    <>
      <InputWrapper error={!!errors?.[item.name]}>
        <InputPlaceholder
          isShow={formValue != ''}
          error={!!errors?.[item.name]}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <InputSelect
          value={formValue}
          handleClick={() => openOptions(item)}
          arrowDown={true}
        />

        {errors?.[item.name] && (
          <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
        )}

        <input
          {...register(item.name, { ...validationsPostings(item, formValue) })}
          type="hidden"
        />
      </InputWrapper>
    </>
  );
};
