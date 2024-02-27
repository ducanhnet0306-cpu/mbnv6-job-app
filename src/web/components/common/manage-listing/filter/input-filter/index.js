import React from 'react';
import { SelectPopupWrapper } from '../select-popup';

const InputFilter = ({ minWidth }) => {
  return (
    <SelectPopupWrapper minWidth={minWidth}>
      <input placeholder="Nhập mã tin" />

      <img src="/icons/search-icon.svg" alt="" />
    </SelectPopupWrapper>
  );
};

export default InputFilter;
