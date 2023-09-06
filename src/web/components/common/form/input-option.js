import { updateLabel } from '@/components/listing/filter/style';
import { useEffect, useState } from 'react';
import { InputPlaceholder, InputSelect, InputWrapper } from './style';

export const InputOption = props => {
  const {
    setInput,
    item,
    filterConfig,
    setActiveSubModal,
    setCurrentItem,
    recordFilterTotal,
    setRecordFilterTotal,
    resultsFilterTotal
  } = props;

  const [label, setLabel] = useState('');

  /** Effects */
  useEffect(() => {
    updateLabel(
      resultsFilterTotal?.filters,
      item,
      filterConfig,
      recordFilterTotal,
      setLabel,
      true
    );
  }, [resultsFilterTotal, recordFilterTotal]);

  //** Functions */
  const handleClick = () => {
    setInput(item.input);
    setActiveSubModal(true);
    setCurrentItem(item);
    updateLabel(
      resultsFilterTotal?.filters,
      item,
      filterConfig,
      recordFilterTotal,
      setLabel,
      true
    );
  };

  if (!item.popup) {
    return null;
  }

  return (
    <>
      <InputWrapper key={item.field}>
        <InputPlaceholder isShow={label != ''}>
          {item.label}
          <span>*</span>
        </InputPlaceholder>
        <InputSelect
          value={label}
          isDisable={false}
          handleClick={handleClick}
        />
      </InputWrapper>
    </>
  );
};
