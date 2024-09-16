import { validationsPostings } from '@/utils/validation';
import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';
import { ErrorSpan } from './style';

const Title = styled.h5`
  font-weight: 700;
  font-size: 14px;
  color: #454749;
  margin-bottom: 8px;

  > span.required {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #bf1d28;
  }
`;

const SpinWrapper = styled.div`
  margin-right: 4px;
  margin-bottom: 24px;
  ${props =>
    props.widthItem &&
    css`
      width: ${props => `${props.widthItem}%`};
    `}
`;

const SpinContent = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  input {
    width: 56px;
    height: 31px;
    font-weight: 400;
    font-size: 15px;
    line-height: 23px;
    color: #000;
    text-align: center;
    padding: 4px 8px;
    border: solid 1px #dadcdf;
    border-radius: 4px;

    &[aria-invalid='true'] {
      border: 1px solid var(--state-negative);
      opacity: 1 !important;
    }
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  input[type='number'] {
    -moz-appearance: textfield;
  }
`;

const Button = styled.button`
  flex: none;
  background: #dcf4fd;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: solid 1px var(--default);

  span {
    font-size: 20px;
  }

  > img {
    width: 20px;
    height: 20px;
  }

  &:disabled {
    border-color: #b4cffe;
    cursor: not-allowed;
  }
`;
export const InputSpin = props => {
  const {
    item,
    record,
    setRecord,
    setValue,
    register,
    errors,
    actionSaveLocalStore
  } = props;
  const [inputValue, setInputValue] = useState(record[item.name] ?? 0);

  useEffect(() => {
    if (item?.min_value > 0 && !record[item.name]) {
      const minValue = item?.min_value;
      setInputValue(minValue);
      setValue(parseFloat(minValue - 1));
    }
  }, []);

  useEffect(() => {
    let temp = { ...record };
    temp[item.name] = inputValue;
    setRecord(temp);
  }, [inputValue]);

  const onChangeHandler = value => {
    setValue(item.name, parseFloat(value), { shouldValidate: true });
    setInputValue(parseFloat(value));
    if (actionSaveLocalStore) {
      actionSaveLocalStore();
    }
  };

  const disabledMinus = inputValue <= item.min_value;

  return (
    <SpinWrapper widthItem={item.width}>
      <Title>
        {item.label} {item.is_required && <span className="required">*</span>}
      </Title>
      <SpinContent>
        <Button
          type="button"
          disabled={disabledMinus}
          onClick={() => {
            if (!disabledMinus) {
              onChangeHandler(inputValue - 1);
            }
          }}
        >
          <img
            src={
              disabledMinus ? '/icons/minus-disabled.svg' : '/icons/minus.svg'
            }
            alt=""
          />
        </Button>
        <input
          value={inputValue}
          type="number"
          {...register(item.name, {
            ...validationsPostings(item, inputValue),
            onChange: e => onChangeHandler(e.target.value || 0)
          })}
          aria-invalid={!!errors[item.name]}
        />
        <Button type="button" onClick={() => onChangeHandler(inputValue + 1)}>
          <img src="/icons/plus.svg" alt="" />
        </Button>
      </SpinContent>
      {errors[item.name] && <ErrorSpan>{errors[item.name].message}</ErrorSpan>}
    </SpinWrapper>
  );
};
