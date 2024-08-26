import { device } from '@/styles/break-points';
import { useState } from 'react';
import styled from 'styled-components';

const LabelWrapper = styled.label`
  width: auto;
  display: flex;
  align-items: center;
  cursor: pointer;
  border-radius: 20px;
  padding: 6px 16px;
  margin-right: 8px;
  margin-top: 8px;
  p {
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
  }

  ${props =>
    props.checkedItem
      ? `
    background: #ECF6FE;
    p {
      color: #0B74E5;
    }
  `
      : `
    background: #ECEDEF;
    p {
      color: #000000;
    }
  `}
`;
const InputRadioWrapper = styled.div`
  display: flex;
  margin-bottom: 24px;
  flex-wrap: wrap;
  width: 60%;

  ${device.down.lg`
      width: 100%;
    `}
`;

const Title = styled.h5`
  font-weight: 700;
  font-size: 14px;
  color: #454749;
  margin-bottom: 8px;
`;

const Wrapper = styled.div`
  width: 100%;
`;

export const InputRadio = props => {
  const { item, record, setRecord, setValue } = props;
  const [inputValue, setInputValue] = useState(record[item.name] ?? '');

  const onSelectWrapper = id => {
    let temp = { ...record };
    if (record[item.name] == id) {
      delete temp[item.name];
      setValue(item.name, '', { shouldValidate: true });
      setInputValue('');
    } else {
      setValue(item.name, id, { shouldValidate: true });
      temp[item.name] = id;
      setInputValue(id);
    }
    setRecord(temp);
  };

  return (
    <Wrapper>
      <Title>{item.label}</Title>
      <InputRadioWrapper>
        {item.options.map(item => {
          return (
            <LabelWrapper
              key={item.id}
              checkedItem={inputValue == item.id}
              onClick={() => onSelectWrapper(item.id)}
            >
              <p>{item.name}</p>
            </LabelWrapper>
          );
        })}
      </InputRadioWrapper>
    </Wrapper>
  );
};
