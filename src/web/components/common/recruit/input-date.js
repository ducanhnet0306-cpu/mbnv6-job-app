import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import styled, { css } from 'styled-components';
import { ErrorSpan } from './style';

const DateRangeWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const InputDateWrapper = styled.div`
  position: relative;
  width: 241px;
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

export const InputDate = ({
  start_date,
  end_date,
  control,
  errors,
  getValues,
  name,
  register
}) => {
  const [focusStartDate, setFocusStartDate] = useState(false);
  const [focusEndDate, setFocusEndDate] = useState(false);
  const [startDateInputValue, setStartDateInputValue] = useState('');
  const [endDateInputValue, setEndDateInputValue] = useState('');

  const startDate = getValues(start_date.name);
  const endDate = getValues(end_date.name);

  const regexDateFormat = /(0[1-9]|[12][0-9]|3[01])(\/|-)(19|20|30|40)\d{2}/g;

  const getValidation = () => {
    const validation = {};
    validation.validate = () => {
      if (startDateInputValue != '' || endDateInputValue != '') {
        if (
          !regexDateFormat.test(startDate) ||
          !regexDateFormat.test(endDate)
        ) {
          return 'Định dạng là MM/YYYY. Ví dụ: 03/2012';
        }
      }
    };
    return validation;
  };

  const onChangeStartDate = (onChange, e) => {
    setStartDateInputValue(e.target.value);
    onChange(e.target.value);
  };

  const onChangeEndDate = (onChange, e) => {
    setEndDateInputValue(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div>
      <DateRangeWrapper>
        <Controller
          name={start_date.name}
          control={control}
          defaultValue={''}
          render={({ field: { onChange, value, ref } }) => (
            <InputDateWrapper>
              <DateRangeLabel pinned={focusStartDate || value != ''}>
                {start_date.label}
              </DateRangeLabel>

              <input
                type="text"
                value={value}
                ref={ref}
                onChange={e => onChangeStartDate(onChange, e)}
                onFocus={() => setFocusStartDate(true)}
                onBlur={() => setFocusStartDate(false)}
              />
            </InputDateWrapper>
          )}
        />

        <Controller
          name={end_date.name}
          control={control}
          defaultValue={''}
          render={({ field: { onChange, value, ref } }) => (
            <InputDateWrapper>
              <DateRangeLabel pinned={focusEndDate || value != ''}>
                {end_date.label}
              </DateRangeLabel>

              <input
                type="text"
                value={value}
                ref={ref}
                onChange={e => onChangeEndDate(onChange, e)}
                onFocus={() => setFocusEndDate(true)}
                onBlur={() => setFocusEndDate(false)}
              />
            </InputDateWrapper>
          )}
        />
      </DateRangeWrapper>

      {errors?.[name] && <ErrorSpan>{errors?.[name].message}</ErrorSpan>}

      <input {...register(name, getValidation())} type="hidden" />
    </div>
  );
};
