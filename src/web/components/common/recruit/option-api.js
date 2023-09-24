import { ErrorSpan, InputPlaceholder, InputWrapper } from './style';
import { InputSelect } from '../form/input-select';
import { validationsPostings } from '@/utils/validation';
import Tooltip from '../tooltip';

export const OptionApi = props => {
  const { item, openOptions, errors, inputValue, register } = props;

  return (
    <div>
      <Tooltip title={item.tooltip}>
        <InputWrapper error={!!errors[item.name]}>
          <InputPlaceholder
            isShow={inputValue != ''}
            error={!!errors[item.name]}
          >
            {item.label}
            {item.is_required && <span>*</span>}
          </InputPlaceholder>
          <InputSelect
            value={inputValue}
            handleClick={() => openOptions(item)}
            arrowDown={true}
          />

          {errors[item.name] && (
            <ErrorSpan>{errors[item.name].message}</ErrorSpan>
          )}

          <input
            {...register(item.name, {
              ...validationsPostings(item, inputValue)
            })}
            type="hidden"
          />
        </InputWrapper>
      </Tooltip>
    </div>
  );
};
