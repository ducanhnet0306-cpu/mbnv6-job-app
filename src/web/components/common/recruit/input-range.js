import styled, { css } from 'styled-components';
import { NumericFormat } from 'react-number-format';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { Controller, useWatch } from 'react-hook-form';
import { device } from '@/styles/break-points';
import { ErrorSpan } from './style';

const RangeWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: ${props => (props.error ? '0px' : '16px')};
`;

const InputNumberWrapper = styled.div`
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
    width: calc(50% - 13px);
  `}
`;

const Label = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000;
  margin-bottom: 8px;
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

const RangeItemLabel = styled.div`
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

const propTypes = {
  /** Cấu hình Input cho from. */
  from: PropTypes.object,
  /** Cấu hình Input cho to. */
  to: PropTypes.object,
  /** `control` của `react-hook-form`. */
  control: PropTypes.object
};

/** Input range, chỉ dùng cho `react-hook-form`. */
const InputRange = ({
  from,
  to,
  label,
  control,
  errors,
  register,
  getValues,
  name,
  message
}) => {
  const [focusMin, setFocusMin] = useState(false);
  const [focusMax, setFocusMax] = useState(false);

  // /** Lấy lương tối thiểu và lương tối đa. */
  const minSalary = +getValues(from.name);
  const maxSalary = +getValues(to.name);

  const getValidation = () => {
    const validation = {};
    validation.validate = () => {
      console.log('min: ', minSalary);
      console.log('max: ', maxSalary);
      return minSalary <= maxSalary || message || 'min <= max';
    };
    return validation;
  };

  return (
    <div>
      <Label>{label}</Label>

      <RangeWrapper error={errors?.[name]}>
        <Controller
          name={from.name}
          control={control}
          defaultValue={0}
          render={({ field: { onChange, value, ref } }) => (
            <InputNumberWrapper>
              <RangeItemLabel pinned={focusMin || value !== ''}>
                {from.label}
              </RangeItemLabel>

              <NumericFormat
                decimalSeparator=","
                thousandSeparator="."
                displayType="input"
                type="tel"
                allowNegative={false}
                onValueChange={(v, s) => onChange(v.value)}
                onFocus={() => setFocusMin(true)}
                onBlur={() => setFocusMin(false)}
                value={value}
                getInputRef={ref}
                valueIsNumericString={false}
              />
            </InputNumberWrapper>
          )}
        />

        <span>-</span>

        <Controller
          name={to.name}
          control={control}
          defaultValue={0}
          render={({ field: { onChange, value, ref } }) => (
            <InputNumberWrapper>
              <RangeItemLabel pinned={focusMax || value !== ''}>
                {to.label}
              </RangeItemLabel>

              <NumericFormat
                decimalSeparator=","
                thousandSeparator="."
                displayType="input"
                type="tel"
                allowNegative={false}
                onValueChange={(v, s) => onChange(v.value)}
                onFocus={() => setFocusMax(true)}
                onBlur={() => setFocusMax(false)}
                value={value}
                getInputRef={ref}
                valueIsNumericString={false}
              />
            </InputNumberWrapper>
          )}
        />
      </RangeWrapper>
      {errors?.[name] && <ErrorSpan>{errors?.[name].message}</ErrorSpan>}

      <input {...register(name, getValidation())} type="hidden" />
    </div>
  );
};

InputRange.propTypes = propTypes;

export { InputRange };
