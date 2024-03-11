import React from 'react';
import { SelectPopupWrapper } from '../select-popup';
import { numberOnly } from '@/utils/common';

const InputFilter = ({ minWidth, keyWord, setKeyWord }) => {
  const onChangeInput = e => {
    setKeyWord(numberOnly(e.target.value));
  };
  return (
    <SelectPopupWrapper minWidth={minWidth}>
      <input
        placeholder="Nhập mã tin"
        onChange={e => onChangeInput(e)}
        value={keyWord}
      />

      <img src="/icons/search-icon.svg" alt="" />
    </SelectPopupWrapper>
  );
};

export default InputFilter;
