import { useEffect, useState } from 'react';
import styled from 'styled-components';
import DatePicker, { registerLocale } from 'react-datepicker';
import vi from 'date-fns/locale/vi';
registerLocale('vi', vi);

import {
  IconWrapper,
  InputPlaceholder,
  InputWrapper,
  MeasureContent,
  TextValue
} from './style';
import { toVnDate } from 'utils/common';
import { Constant } from 'resources';
import DatePickerStyle from '@/styles/date-picker';

const DateWrapper = styled.div`
  position: relative;
  .react-datepicker-popper {
    z-index: 2;
  }
  .icon-date {
    pointer-events: none;
  }
  .react-datepicker__day {
    &:hover {
      background: var(--default);
      color: var(--state-white);
    }
  }
  .react-datepicker__day--keyboard-selected {
    background: var(--default);
    color: var(--state-white);
  }
  .react-datepicker-popper[data-placement^='bottom'] {
    padding-top: 15px;
  }
  .react-datepicker-popper[data-placement^='bottom']
    .react-datepicker__triangle::before,
  .react-datepicker-popper[data-placement^='bottom']
    .react-datepicker__triangle::after {
    left: -25px;
  }
  .react-datepicker-popper[data-placement^='top']
    .react-datepicker__triangle::before,
  .react-datepicker-popper[data-placement^='top']
    .react-datepicker__triangle::after {
    left: -25px;
  }
  .react-datepicker__close-icon {
    display: none;
  }
  input {
    width: 100%;
    border: none;
    background: transparent;
    height: 46px;
    font-size: 0;
  }
`;

export const InputDate = props => {
  const { item, setValue, errors, isEdit, record, setRecord } = props;

  const [startDate, setStartDate] = useState(
    record[item.name] ? new Date(record[item.name]) : ''
  );
  const [displayDate, setDisplayDate] = useState('');

  useEffect(() => {
    if (record[item.name]) {
      let value = new Date(record[item.name]);
      setValue(item.name, value.toISOString());
      setDisplayDate(toVnDate(value));
    }
  }, []);

  useEffect(() => {
    if (startDate != '') {
      let value = new Date(startDate);
      let temp = { ...record };
      temp[item.name] = value.toISOString();
      setRecord(temp);
      setDisplayDate(toVnDate(value.toISOString()));
    }
  }, [startDate]);

  const updateDate = date => {
    if (date) {
      setStartDate(Date.parse(date));
    }
  };

  const addDays = count => {
    const date = new Date();
    date.setDate(date.getDate() + count);
    return date;
  };

  const clearData = event => {
    if (event.target == event.currentTarget) {
      setValue(item.name, '');
      let temp = { ...record };
      delete temp[item.name];
      setRecord(temp);
      setDisplayDate('');
      setStartDate('');
    }
  };

  return (
    <>
      <DatePickerStyle />
      <InputWrapper
        className={isEdit ? (item.is_editable ? '' : 'disable') : ''}
        aria-invalid={!!errors[item.name]}
        id={item.name}
        widthItem={item.width}
        fullWidth={record?.flow_id === Constant.subcategory_id.find_job}
      >
        <InputPlaceholder
          isShow={displayDate != ''}
          isDisable={isEdit ? !item.is_editable : false}
        >
          {item.label}
          {item.is_required && <span>*</span>}
        </InputPlaceholder>
        <DateWrapper isValue={startDate == ''}>
          <DatePicker
            selected={startDate}
            onChange={date => updateDate(date)}
            locale="vi"
            dateFormat="dd/MM/yyyy"
            minDate={addDays(item.min_value ?? 0)}
            maxDate={addDays(item.max_value ?? 180)}
            isClearable
            disabledKeyboardNavigation
            onFocus={e => e.target.blur()}
          />
        </DateWrapper>
        <TextValue>{displayDate}</TextValue>
        <MeasureContent isRight={true} isDisable={displayDate == ''}>
          {displayDate != '' ? (
            <IconWrapper type="button" onClick={clearData}>
              <span className="icon-close"></span>
            </IconWrapper>
          ) : (
            <IconWrapper type="button">
              <img
                src="/icons/icon-calendar.svg"
                alt=""
                width={28}
                height={28}
              />
            </IconWrapper>
          )}
        </MeasureContent>
      </InputWrapper>
    </>
  );
};
