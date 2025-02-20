import styled from 'styled-components';
import { validationsPostings } from '@/utils/validation';
import { ErrorSpan } from './style';
import { device } from '@/styles/break-points';
import { useWatch } from 'react-hook-form';
import { useEffect } from 'react';

const EmailWrapper = styled.button`
  border-radius: 4px;
  background-color: transparent;
  width: 100%;
  height: 51px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid ${props => (props.error ? '#BF1D28' : '#dddde3')};
  cursor: pointer;

  ${device.down.lg`
    height: 40px;
  `}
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
  color: #000;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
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

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

/** Email cho Form tạo hồ sơ. */
export const InputEmail = props => {
  const { item, openValidate, register, errors, control, clearErrors } = props;

  const valueForm = useWatch({ name: item.name, control }) || '';

  useEffect(() => {
    if (valueForm) {
      clearErrors(item.name);
    }
  }, [valueForm]);

  return (
    <Wrapper>
      <EmailWrapper
        error={errors[item.name]}
        onClick={() => openValidate(item)}
        type="button"
      >
        {!valueForm ? (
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
                <span>{valueForm}</span>
              </InputValue>
            </InputWrapper>

            <span className="btn-add">
              <img src="/icons/pencil.svg" alt="" />
            </span>
          </>
        )}

        <input
          {...register(item.name, {
            ...validationsPostings(item)
          })}
          type="hidden"
        />
      </EmailWrapper>

      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}
    </Wrapper>
  );
};
