import React from 'react';
import { SelectPopupWrapper } from '../select-popup';
import { numberOnly } from '@/utils/common';

const InputFilter = ({ minWidth, params, setParams }) => {
  const onChangeInput = e => {
    setParams({ ...params, keyword: numberOnly(e.target.value) });
  };
  return (
    <SelectPopupWrapper minWidth={minWidth}>
      <input
        placeholder="Nhập mã tin"
        onChange={e => onChangeInput(e)}
        value={params.keyword}
      />

      <img src="/icons/search-icon.svg" alt="" />
    </SelectPopupWrapper>
  );
};

export default InputFilter;
