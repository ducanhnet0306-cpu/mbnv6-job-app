import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import { useWatch } from 'react-hook-form';
import styled, { css } from 'styled-components';
import { ErrorSpan } from './style';
import { isValid } from 'date-fns';
import { formatDate } from '@/utils/common';

const DateRangeWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const InputDateWrapper = styled.div`
  position: relative;
  width: 100%;
  border: 1px solid #dadcdf;
  border-radius: 8px;
  height: 51px;

  input {
    padding: 13px 9px 0px 13px;
    text-align: left;
    width: 100%;
    height: 100%;
    font-weight: 400;
    font-size: 14px;
    font-family: Arial;
    background: none;
  }

  ${device.down.lg`
    width: 50%;
  `}
`;

const showLabelCss = css`
  left: 10px;
  top: 2px;
  background: none;
  font-size: 12px;
  color: #b1b3b5;
`;

const hiddenLabelCss = css`
  left: 10px;
  top: 14px;
  font-size: 14px;
`;

const DateRangeLabel = styled.div`
  position: absolute;
  padding: 0px 4px;
  font-weight: 400;

  ${props => (props.pinned ? showLabelCss : hiddenLabelCss)}

  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
`;

const regexDateFormat =
  /(0[1-9]|1[0-2])(\/)(19|20|21|22|23|24|25|26|27|28|29)\d{2}/;

const combineKeys = ['c', 'a', 'v'];
const specialKeyCodes = [
  'control',
  'tab',
  'arrowleft',
  'arrowright',
  'backspace',
  'delete'
];

export const InputDate = ({
  control,
  errors,
  getValues,
  register,
  item,
  setValue,
  clearErrors
}) => {
  const { start_date, end_date, name } = item;

  const [focusStartDate, setFocusStartDate] = useState(false);
  const [focusEndDate, setFocusEndDate] = useState(false);
  const [startDateDisplay, setStartDateDisplay] = useState('');
  const [endDateDisplay, setEndDateDisplay] = useState('');

  const startDate = useWatch({ name: start_date.name, control });
  const endDate = useWatch({ name: end_date.name, control });

  useEffect(() => {
    if (startDate && isValid(new Date(startDate))) {
      setStartDateDisplay(formatDate(startDate, 'MM/yyyy'));
    }
  }, []);

  useEffect(() => {
    if (endDate && isValid(new Date(endDate))) {
      setEndDateDisplay(formatDate(endDate, 'MM/yyyy'));
    }
  }, []);

  const getValidation = () => {
    const validation = {};
    validation.validate = () => {
      if (startDateDisplay != '' && endDateDisplay != '') {
        const [startMonth, startYear] = startDateDisplay.split('/');
        const [endMonth, endYear] = endDateDisplay.split('/');

        if (+startYear === +endYear && +startMonth > +endMonth) {
          return 'Tháng bắt đầu phải nhỏ hơn Tháng kết thúc';
        }

        if (
          startMonth > 12 ||
          startMonth < 1 ||
          endMonth > 12 ||
          endMonth < 1
        ) {
          return 'Tháng từ 01 -> 12';
        }

        if (+startYear > 3000 || +endYear > 3000) {
          return 'Năm phải nhỏ hơn 3000';
        }

        if (+startYear > +endYear) {
          return 'Năm bắt đầu phải nhỏ hơn hoặc bằng Năm kết thúc';
        }

        if (
          !regexDateFormat.test(startDateDisplay) ||
          !regexDateFormat.test(endDateDisplay)
        ) {
          return 'Định dạng là MM/YYYY. Ví dụ: 03/2012';
        }
      }
    };
    return validation;
  };

  const onChangeDate = (e, setDate, name) => {
    const value = e.target.value;
    setDate(value);

    if (value == '') {
      setValue(name, null);
    }

    if (validDate(value)) {
      const [month, year] = e.target.value.split('/');

      setValue(name, new Date(year, month - 1, 1));
    }
  };

  const handleKeyDown = (e, value, setInputValue) => {
    const [month] = value.split('/');

    if (
      specialKeyCodes.includes(e.key.toLowerCase()) ||
      (combineKeys.includes(e.key) && e.ctrlKey === true)
    ) {
    } else if (e.key == '/') {
      if (value.includes('/')) {
        e.preventDefault();
      }
    } else if (+e.key >= 0 && +e.key <= 9) {
      if (month.length == 2 && value.length < 3) {
        value = value + '/';
        setInputValue(value);
      }
    } else {
      e.preventDefault();
    }
  };

  const onBlur = (value, setFocus, setInputValue) => {
    setFocus(false);

    const [month] = value.split('/');

    if (month.length < 2 && value.length > 0) {
      if (month < 10) {
        value = '0' + value;
        setInputValue(value);
      }
    }
  };

  const validDate = date => {
    const [month] = date.split('/');

    if (month > 12 || month < 1) {
      return false;
    }

    if (!regexDateFormat.test(date)) {
      return false;
    }

    return true;
  };

  return (
    <div>
      <DateRangeWrapper>
        <InputDateWrapper>
          <DateRangeLabel pinned={focusStartDate || startDateDisplay != ''}>
            {start_date.label}
          </DateRangeLabel>

          <input
            type="text"
            value={startDateDisplay}
            onChange={e =>
              onChangeDate(e, setStartDateDisplay, start_date.name)
            }
            onFocus={() => setFocusStartDate(true)}
            onBlur={() =>
              onBlur(startDateDisplay, setFocusStartDate, setStartDateDisplay)
            }
            maxLength={start_date.maxLength && start_date.maxLength}
            onKeyDown={e =>
              handleKeyDown(e, startDateDisplay, setStartDateDisplay)
            }
          />
        </InputDateWrapper>

        <InputDateWrapper>
          <DateRangeLabel pinned={focusEndDate || endDateDisplay != ''}>
            {end_date.label}
          </DateRangeLabel>

          <input
            type="text"
            value={endDateDisplay}
            onChange={e => onChangeDate(e, setEndDateDisplay, end_date.name)}
            onFocus={() => setFocusEndDate(true)}
            onBlur={() =>
              onBlur(endDateDisplay, setFocusEndDate, setEndDateDisplay)
            }
            maxLength={end_date.maxLength && end_date.maxLength}
            onKeyDown={e => handleKeyDown(e, endDateDisplay, setEndDateDisplay)}
          />
        </InputDateWrapper>
      </DateRangeWrapper>

      {errors?.[name] && <ErrorSpan>{errors?.[name].message}</ErrorSpan>}

      <input {...register(name, getValidation())} type="hidden" />
    </div>
  );
};
