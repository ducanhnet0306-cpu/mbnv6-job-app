import { SelectPopupWrapper } from '../select-popup';
import { numberOnly } from '@/utils/common';

const InputFilter = ({ minWidth, params, setParams }) => {
  const onChangeInput = e => {
    const inputValue = e.target.value;

    if (!isNaN(inputValue)) {
      setParams({ ...params, keyword: numberOnly(inputValue) });
    }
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
