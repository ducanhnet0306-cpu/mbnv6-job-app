import React, { useEffect, useState } from 'react';
import { Controller, useWatch } from 'react-hook-form';
import styled, { css } from 'styled-components';
import { ErrorSpan } from './style';
import { isValid } from 'date-fns';
import { formatDate } from '@/utils/common';
import { commonValidations } from '@/utils/validation';

const DateRangeWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

const InputWrapper = styled.div`
  width: 50%;
`;

const StyledInput = styled.div`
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
  .required {
    color: #bf1d28;
  }
`;

const regexDateFormat = /(0[1-9]|1[0-2])(\/)\d{4}/;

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
  register,
  item,
  setValue,
  setError,
  clearErrors,
  trigger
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
      clearErrors(start_date.name);
      setStartDateDisplay(formatDate(startDate, 'MM/yyyy'));
    } else {
      if (startDate) {
        trigger(start_date.name);
      }
    }
  }, [startDate, clearErrors, start_date.name, trigger]);

  useEffect(() => {
    if (endDate && isValid(new Date(endDate))) {
      clearErrors(end_date.name);
      setEndDateDisplay(formatDate(endDate, 'MM/yyyy'));
    } else {
      if (endDate) {
        trigger(end_date.name);
      }
    }
  }, [endDate, clearErrors, end_date.name, trigger]);

  useEffect(() => {
    if (startDate && endDate) {
      trigger(name);
    } else {
      clearErrors(name);
    }
  }, [startDate, endDate, clearErrors, trigger, name]);

  const getRangeValidation = () => {
    const validation = {};
    validation.validate = () => {
      const startDateValid = regexDateFormat.test(startDateDisplay);
      const endDateValid = regexDateFormat.test(endDateDisplay);

      if (startDateValid || endDateValid) {
        if (startDateDisplay && !endDateDisplay) {
          setError(end_date.name, {
            type: 'required',
            message: `Không được bỏ trống ${end_date.label}`
          });
          return {};
        }

        if (!startDateDisplay && endDateDisplay) {
          setError(start_date.name, {
            type: 'required',
            message: `Không được bỏ trống ${start_date.label}`
          });
          return {};
        }
      }

      if (startDateValid && endDateValid) {
        if (new Date(startDate).getTime() > new Date(endDate).getTime()) {
          return `${start_date.label} phải nhỏ hơn hoặc bằng ${end_date.label}`;
        }
      }
    };
    return validation;
  };

  const getInputValidation = value => {
    const validation = {};
    validation.validate = () => {
      if (value) {
        if (!regexDateFormat.test(value)) {
          return 'Sai định dạng MM/YYYY';
        }

        let [month, year] = value.split('/');
        month = +month;
        year = +year;

        if (year < 1900) {
          return 'Năm phải lớn hơn hoặc bằng 1900';
        }

        if (month > 12 || month < 1) {
          return 'Tháng từ 01 - 12';
        }
      }
    };
    return validation;
  };

  const getWorkingDate = (year, month) =>
    new Date(year, month - 1, 1, 0, 0, 0, 0);

  const onChangeDate = (e, setDate, name) => {
    const value = e.target.value;
    setDate(value);

    if (value == '') {
      setValue(name, null);
    }

    if (validDate(value)) {
      let [month, year] = e.target.value.split('/');
      month = +month;
      year = +year;

      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYear = now.getFullYear();
      if (
        year > currentYear ||
        (year === currentYear && month > currentMonth)
      ) {
        setValue(name, getWorkingDate(currentYear, currentMonth));
      } else {
        setValue(name, getWorkingDate(year, month));
      }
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

  const onBlur = (value, setFocus, inputConfig) => {
    setFocus(false);

    const values = value.split('/');
    if (values.length > 1) {
      let [month, year] = values;
      month = +month;
      year = +year;
      if (month >= 1 && month < 12 && year >= 1900) {
        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();
        if (
          year > currentYear ||
          (year === currentYear && month > currentMonth)
        ) {
          setValue(inputConfig.name, getWorkingDate(currentYear, currentMonth));
        } else {
          setValue(inputConfig.name, getWorkingDate(year, month));
        }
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
        <Controller
          name={start_date.name}
          control={control}
          rules={commonValidations(start_date)}
          render={({ fieldState: { error } }) => (
            <InputWrapper>
              <StyledInput>
                <DateRangeLabel
                  pinned={focusStartDate || startDateDisplay != ''}
                >
                  {start_date.label}{' '}
                  {start_date.is_required && (
                    <span className="required"> * </span>
                  )}
                </DateRangeLabel>

                <input
                  type="text"
                  value={startDateDisplay}
                  onChange={e =>
                    onChangeDate(e, setStartDateDisplay, start_date.name)
                  }
                  onFocus={() => setFocusStartDate(true)}
                  onBlur={() =>
                    onBlur(startDateDisplay, setFocusStartDate, start_date)
                  }
                  maxLength={start_date.maxLength && start_date.maxLength}
                  onKeyDown={e =>
                    handleKeyDown(e, startDateDisplay, setStartDateDisplay)
                  }
                  placeholder={focusStartDate ? 'MM/YYYY' : ''}
                />
              </StyledInput>
              {error?.message && <ErrorSpan>{error.message}</ErrorSpan>}
            </InputWrapper>
          )}
        />

        <Controller
          name={end_date.name}
          control={control}
          rules={commonValidations(end_date)}
          render={({ fieldState: { error } }) => (
            <InputWrapper>
              <StyledInput>
                <DateRangeLabel pinned={focusEndDate || endDateDisplay != ''}>
                  {end_date.label}{' '}
                  {end_date.is_required && (
                    <span className="required"> * </span>
                  )}
                </DateRangeLabel>

                <input
                  type="text"
                  value={endDateDisplay}
                  onChange={e =>
                    onChangeDate(e, setEndDateDisplay, end_date.name)
                  }
                  onFocus={() => setFocusEndDate(true)}
                  onBlur={() =>
                    onBlur(endDateDisplay, setFocusEndDate, end_date)
                  }
                  maxLength={end_date.maxLength && end_date.maxLength}
                  onKeyDown={e =>
                    handleKeyDown(e, endDateDisplay, setEndDateDisplay)
                  }
                  placeholder={focusEndDate ? 'MM/YYYY' : ''}
                />
              </StyledInput>
              {error?.message && <ErrorSpan>{error.message}</ErrorSpan>}
            </InputWrapper>
          )}
        />
      </DateRangeWrapper>

      {errors?.[name] && <ErrorSpan>{errors?.[name].message}</ErrorSpan>}

      <input {...register(name, getRangeValidation())} type="hidden" />
      <input
        {...register(start_date.name, getInputValidation(startDateDisplay))}
        type="hidden"
      />
      <input
        {...register(end_date.name, getInputValidation(endDateDisplay))}
        type="hidden"
      />
    </div>
  );
};
