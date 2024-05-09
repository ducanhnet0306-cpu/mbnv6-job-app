import {
  ErrorSpan,
  InputPlaceholder,
  InputWrapper,
  StyledInput
} from './style';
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
    <InputWrapper>
      <StyledInput error={!!errors?.[item.name]}>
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

        <input
          {...register(item.name, {
            ...validationsPostings(item, formValue)
          })}
          aria-hidden="true"
          tabIndex={-1}
          className="hidden-input"
          readOnly
        />
      </StyledInput>

      {errors?.[item.name] && (
        <ErrorSpan>{errors?.[item.name].message}</ErrorSpan>
      )}
    </InputWrapper>
  );
};
