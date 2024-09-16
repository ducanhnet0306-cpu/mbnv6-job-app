import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { ErrorSpan } from './style';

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
  position: relative;

  ${device.down.lg`
      width: 100%;
    `}
  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }
`;

const Title = styled.h5`
  font-weight: 700;
  font-size: 14px;
  color: #454749;
  margin-bottom: 8px;
  span {
    color: #c8152b;
  }
`;

const Wrapper = styled.div`
  width: 100%;
`;
const ContentError = styled.div`
  position: relative;
  bottom: 14px;
`;

export const InputRadio = props => {
  const { item, record, setRecord, setValue, errors, register } = props;
  const [inputValue, setInputValue] = useState(record[item.name] ?? '');

  /* set default value  */
  useEffect(() => {
    const value = record[item.name];
    if (!!value) {
      setValue(item.name, value);
      setInputValue(value);
    }
  }, []);

  const onSelectWrapper = id => {
    if (id !== record[item.name]) {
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
    }
  };

  const getValidation = () => {
    const validation = {};
    if (item?.is_required) {
      validation.validate = v =>
        (v !== '' && v !== undefined && v !== null) ||
        'Vui lòng chọn ' + (item?.placeholder || item.label);
    }
    return validation;
  };

  return (
    <Wrapper>
      <Title>
        {item.label} {item?.is_required && <span> * </span>}{' '}
      </Title>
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

        <input
          {...register(item.name, getValidation())}
          tabIndex={-1}
          className="hidden-input"
        />
      </InputRadioWrapper>
      {errors[item.name] && (
        <ContentError>
          <ErrorSpan>{errors[item.name]?.message}</ErrorSpan>
        </ContentError>
      )}
    </Wrapper>
  );
};
