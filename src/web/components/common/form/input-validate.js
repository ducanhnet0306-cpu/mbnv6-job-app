import React, { useState } from 'react';
import styled from 'styled-components';
import { validationsPostings } from './../../../utils/validation';
import { ErrorSpan } from './style';

const ValidateWrapper = styled.button`
  border-radius: 4px;
  background-color: transparent;
  width: 100%;
  height: 51px;
  margin-top: ${props => (props.isShow ? '16px' : '8px')};
  padding: 0 16px;
  display: flex;
  align-items: center;
  position: relative;
  border: 1px solid #dddde3;
  cursor: pointer;

  &:disabled {
    border: 1px solid #ecedef;
    cursor: not-allowed;
  }
`;

const flexStyle = `
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const AddValueWrapper = styled.div`
  ${props => !props.isShow && flexStyle}

  .value {
    ${props =>
      props.isShow
        ? 'color: #212325; font-weight: 400;'
        : 'color: #003A9B; font-weight: 700;'}
    color: ${props => props.isDisable && '#B1B3B5'};
    font-size: 14px;
  }

  .btn-add {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #ecedef;
  }

  .text-danger {
    color: #c8152b;
  }
`;

const InputPlaceholderValidate = styled.span`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 0;
      padding: 0 10px;
      background: none;
      font-size: 12px;
      color: #B1B3B5;
      `
      : `
        display: none;
  `}
  ${props => (props.focused ? 'color: #52ABF4;' : '')}
  ${props => (props.error ? 'color: #C8152B;' : '')}
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  span {
    color: #c8152b;
  }
  &.disable {
    color: rgba(0, 0, 0, 0.15);
    span {
      color: rgba(0, 0, 0, 0.15);
    }
  }
  .verified {
    padding: 4px;
    margin-left: 4px;
    background-color: #078959;
    color: var(--state-white);
    border-radius: 4px;
    white-space: nowrap;
    font-size: 10px;
    font-weight: 400;
    line-height: 150%;
  }
`;

export const InputValidate = props => {
  const { item, openValidate, valueForm, register, errors } = props;

  const [isDisable, setIsDisable] = useState(false);
  const [isShow, setIsShow] = useState(false);

  return (
    <>
      <ValidateWrapper
        onClick={() => openValidate(item)}
        disabled={isDisable}
        isShow={isShow}
        type="button"
      >
        <AddValueWrapper>
          <InputPlaceholderValidate isShow={isShow} focused={false}>
            {item.label}
            {item.is_required && <span>*</span>}
            {item.is_required && <span className="verified">Đã xác thực</span>}
          </InputPlaceholderValidate>

          <p className="value">
            {valueForm || item.placeholder}
            {item.is_required && !isShow && (
              <span className="text-danger">*</span>
            )}
          </p>

          <input
            {...register(item.name, {
              ...validationsPostings(item, valueForm)
            })}
            type="hidden"
          />

          {!isShow && (
            <span className="btn-add">
              <img src={`/icons/icon-add.svg`} alt="" />
            </span>
          )}
        </AddValueWrapper>
      </ValidateWrapper>

      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}
    </>
  );
};
