import { device } from '@/styles/break-points';
import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import styled, { css } from 'styled-components';

const DateRangeWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: ${props => (props.error ? '0px' : '16px')};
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
    width: calc(50% - 13px);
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
  getValues,
  name
}) => {
  console.log('start_date', start_date);
  const [focusStartDate, setFocusStartDate] = useState(false);
  const [focusEndDate, setFocusEndDate] = useState(false);
  return (
    <div>
      <DateRangeWrapper>
        <Controller
          name={start_date.name}
          control={control}
          defaultValue={''}
          render={({ field: { onChange, value, ref } }) => {
            console.log('value', value);
            return (
              <InputDateWrapper>
                <DateRangeLabel pinned={focusStartDate || value != ''}>
                  {start_date.label}
                </DateRangeLabel>

                <input
                  type="text"
                  value={value}
                  ref={ref}
                  onChange={onChange}
                  onFocus={() => setFocusStartDate(true)}
                  onBlur={() => setFocusStartDate(false)}
                />
              </InputDateWrapper>
            );
          }}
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
                onChange={onChange}
                onFocus={() => setFocusEndDate(true)}
                onBlur={() => setFocusEndDate(false)}
              />
            </InputDateWrapper>
          )}
        />
      </DateRangeWrapper>
    </div>
  );
};
