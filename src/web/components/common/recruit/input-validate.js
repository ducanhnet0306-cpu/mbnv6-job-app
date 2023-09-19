import React, { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { validationsPostings } from '@/utils/validation';
import { ErrorSpan } from './style';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { numberOnly } from '@/utils/common';

const ValidateWrapper = styled.button`
  border-radius: 4px;
  background-color: transparent;
  width: 100%;
  height: 51px;
  margin-top: 16px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  justify-content: center;
  border: 1px solid #dddde3;
  cursor: pointer;

  &:disabled {
    border: 1px solid #ecedef;
    cursor: not-allowed;
  }
`;

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;

  .btn-add {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #ecedef;
  }

  .required {
    color: #c8152b;
  }
`;

const InputValue = styled.span`
  color: ${props => (props.showLabel ? '#212325' : '#003a9b')};
  font-size: 14px;
  font-weight: ${props => (props.showLabel ? '400' : '700')};
  line-height: 21px;
`;

const InputLabel = styled.div`
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;

  display: ${props => (props.isShow ? 'block' : 'none')};
  pointer-events: none;
  user-select: none;
  color: #b1b3b5;

  .required {
    color: #bf1d28;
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
    line-height: 15px;
  }
`;

export const InputValidate = props => {
  const {
    state: {
      user: { self, authorized }
    }
  } = useAppContext();

  const {
    item,
    openValidate,
    valueForm,
    setValue,
    register,
    errors,
    dataApplied
  } = props;

  const [isDisable, setIsDisable] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    if (authorized) {
      if (item.name === Constant.input_type.phone && self.phone) {
        setValue(item.name, numberOnly(self.phone));
        setIsDisable(true);
        setShowLabel(true);
      }
    }

    if (item.name === Constant.input_type.email && !!valueForm) {
      setShowLabel(true);
      if (dataApplied[item.name]) {
        setValue(item.name, dataApplied[item.name]);
      }
    }
  }, [self, authorized, dataApplied, valueForm]);

  return (
    <>
      <ValidateWrapper
        onClick={() => openValidate(item)}
        disabled={isDisable}
        type="button"
      >
        <InputLabel isShow={showLabel} focused={false}>
          <span>{item.label}</span>
          {item.is_required && <span className="required"> *</span>}
          {self?.phone && <span className="verified">Đã xác thực</span>}
        </InputLabel>

        <InputWrapper>
          <InputValue showLabel={showLabel}>
            {valueForm || item.placeholder}
            {!showLabel && item.is_required && (
              <span className="required"> *</span>
            )}
          </InputValue>

          <input
            {...register(item.name, {
              ...validationsPostings(item, valueForm)
            })}
            type="hidden"
          />

          {!showLabel && (
            <span className="btn-add">
              <img src="/icons/icon-add.svg" alt="" />
            </span>
          )}
        </InputWrapper>
      </ValidateWrapper>

      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}
    </>
  );
};
