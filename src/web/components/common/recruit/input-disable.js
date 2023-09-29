import React, { useEffect } from 'react';
import { InputPlaceholder, InputWrapper } from './style';
import { InputSelect } from '../form/input-select';

export const InputDisable = props => {
  const { item, jobType, setValue } = props;

  useEffect(() => {
    if (jobType.id) {
      setValue(item.name, [jobType.id] ?? '');
    }
  }, [jobType]);

  return (
    <>
      <InputWrapper isDisable={true} className="disable">
        <InputPlaceholder isShow={true} focused={false} isDisable={true}>
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <InputSelect value={jobType?.name} isDisable={true} arrowDown={true} />
      </InputWrapper>
    </>
  );
};
