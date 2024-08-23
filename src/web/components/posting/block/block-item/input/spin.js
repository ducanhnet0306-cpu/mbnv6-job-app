import { useEffect, useState } from 'react';
import { Constant } from 'resources';
import styled, { css } from 'styled-components';
import { device } from 'styles/break-points';

const Title = styled.h5`
  font-weight: 700;
  font-size: 14px;
  color: #454749;
  margin-bottom: 8px;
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

export const SpinContent = styled.div`
  display: flex;
  align-items: center;
  input {
    width: ${props => (props.customWidth ? '50px' : '20px')};
    height: 24px;
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    color: #454749;
    margin: 0 5px;
    text-align: center;
    border: none;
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
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    font-size: 20px;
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
    <SpinWrapper
      widthItem={item?.width}
      fullWidth={record?.flow_id === Constant.subcategory_id.find_job}
    >
      <Title>{item.label}</Title>
      <SpinContent customWidth={item?.max_value >= 1000}>
        <Button
          type="button"
          onClick={() => {
            setInputValue(inputValue > 0 ? inputValue - 1 : 0);
          }}
        >
          <img src="/icons/minus.svg" alt="" width={28} height={28} />
        </Button>
        <input
          value={inputValue}
          type="number"
          {...register(item.name, {
            onChange: e => onChangeHandler(e)
          })}
        />
        <Button type="button" onClick={() => setInputValue(inputValue + 1)}>
          <img src="/icons/plus.svg" alt="" width={28} height={28} />
        </Button>
      </SpinContent>
    </SpinWrapper>
  );
};
