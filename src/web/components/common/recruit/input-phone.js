import React, { useEffect } from 'react';
import styled from 'styled-components';
import { validationsPostings } from '@/utils/validation';
import { ErrorSpan } from './style';
import { useAppContext } from '@/context';
import { numberOnly } from '@/utils/common';
import { useWatch } from 'react-hook-form';
import { device } from '@/styles/break-points';

const PhoneWrapper = styled.button`
  border-radius: 4px;
  background-color: transparent;
  width: 100%;
  height: 51px;
  margin-top: 16px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #dddde3;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    background-color: #f4f3f6;
  }

  ${device.down.lg`
    height: 40px;
  `}
`;

const InputWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;

  .required {
    color: #c8152b;
  }
`;

const InputValue = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #000;

  .phone {
    color: #084ab9;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }
`;

const InputLabel = styled.div`
  color: #003a9b;
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;

  .required {
    color: #bf1d28;
  }
`;

const Verified = styled.span`
  font-size: 10px;
  font-weight: 400;
  line-height: 15px;
  color: #fff;
  background-color: #078959;
  border-radius: 4px;
  padding: 0 4px;
`;

/** Phone form tạo hồ sơ. */
export const InputPhone = props => {
  const {
    state: {
      user: { self, authorized }
    }
  } = useAppContext();

  const { item, openValidate, setValue, register, errors, control } = props;

  const formValue = useWatch({ name: item.name, control }) || '';

  useEffect(() => {
    if (authorized && self.phone) {
      setValue(item.name, numberOnly(self.phone));
    }
  }, [self, authorized]);

  return (
    <>
      <PhoneWrapper
        onClick={() => openValidate(item)}
        type="button"
        disabled={!!formValue}
      >
        {!formValue ? (
          <>
            <InputLabel focused={false}>
              <span>{item.label}</span>
              {item.is_required && <span className="required"> *</span>}
            </InputLabel>

            <span className="btn-add">
              <img src="/icons/icon-add.svg" alt="" />
            </span>
          </>
        ) : (
          <>
            <InputWrapper>
              <InputValue>
                <span>
                  Thông tin liên hệ: <span className="phone">{formValue}</span>
                </span>
              </InputValue>

              <Verified>Đã xác thực</Verified>
            </InputWrapper>

            {/* <span className="btn-add">
              <img src="/icons/pencil.svg" alt="" />
            </span> */}
          </>
        )}

        <input
          {...register(item.name, {
            ...validationsPostings(item, formValue)
          })}
          type="hidden"
        />
      </PhoneWrapper>

      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}
    </>
  );
};
