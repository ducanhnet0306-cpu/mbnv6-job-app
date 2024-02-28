import React from 'react';
import { SelectPopupWrapper } from '../select-popup';
import { numberOnly } from '@/utils/common';

const InputFilter = ({ minWidth, setParams, params }) => {
  const onChangeInput = e => {
    setParams({ ...params, classified_id: numberOnly(e.target.value) });
  };
  return (
    <SelectPopupWrapper minWidth={minWidth}>
      <input placeholder="Nhập mã tin" onChange={e => onChangeInput(e)} />

      <img src="/icons/search-icon.svg" alt="" />
    </SelectPopupWrapper>
  );
};

export default InputFilter;
