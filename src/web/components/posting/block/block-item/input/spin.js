import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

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
  width: 25%;
  ${device.down.lg`
    width: 40%;
  `}
  ${props =>
    props.fullWidth &&
    css`
      width: ${props =>
        props.widthItem == '50'
          ? 'calc(50% - 4px); margin-right: 4px;'
          : props.widthItem == '25'
          ? '25%'
          : 'calc(100% - 4px)'};
      ${device.down.lg`
    width: 100%;
  `}
    `}
`;

const SpinContent = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  input {
    width: 40px;
    height: 31px;
    font-weight: 400;
    font-size: 15px;
    line-height: 23px;
    color: #000;
    text-align: center;
    padding: 4px 8px;
    border: solid 1px #dadcdf;
    border-radius: 4px;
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
`;
export const InputSpin = props => {
  const { item, record, setRecord, setValue, register } = props;
  const [inputValue, setInputValue] = useState(record[item.name] ?? 0);

  useEffect(() => {
    let temp = { ...record };
    temp[item.name] = inputValue;
    setRecord(temp);
  }, [inputValue]);

  const onChangeHandler = e => {
    let value = e.target.value == '' ? 0 : e.target.value;
    setValue(item.name, parseFloat(value));
    setInputValue(parseFloat(value));
  };

  return (
    <SpinWrapper widthItem={item?.width}>
      <Title>
        {item.label} {item.is_required && <span className="required">*</span>}
      </Title>
      <SpinContent>
        <Button
          type="button"
          onClick={() => {
            setInputValue(inputValue > 0 ? inputValue - 1 : 0);
          }}
        >
          <img src="/icons/minus.svg" alt="" />
        </Button>
        <input
          value={inputValue}
          type="number"
          {...register(item.name, {
            onChange: e => onChangeHandler(e)
          })}
        />
        <Button type="button" onClick={() => setInputValue(inputValue + 1)}>
          <img src="/icons/plus.svg" alt="" />
        </Button>
      </SpinContent>
    </SpinWrapper>
  );
};
