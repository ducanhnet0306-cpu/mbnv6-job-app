import { CheckBoxBig, Label } from '@/components/common/form';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

const CheckBoxLabel = styled(Label)`
  display: flex;
  align-items: flex-end;
  cursor: pointer;
  input {
    margin-right: 8px;
  }
`;

const StepInputWrapper = styled.div`
  width: 100%;
  padding: 10px 0px;
  position: relative;
  cursor: pointer;
  input {
    font-size: 14px;
  }
  label {
    font-size: 14px;
    font-weight: 400;
    color: var(--cement-darker);
  }
  margin-bottom: 16px;
`;

export const InputCheckBox = props => {
  const { item, isEdit, record, setRecord } = props;

  const [inputVal, setInputVal] = useState(record[item.name] ? true : false);
  useEffect(() => {
    let temp = { ...record };
    if (inputVal) {
      temp[item.name] = true;
    } else {
      delete temp[item.name];
    }
    setRecord(temp);
  }, [inputVal]);

  return (
    <StepInputWrapper>
      <CheckBoxLabel>
        <CheckBoxBig
          defaultChecked={inputVal}
          onChange={() => {
            setInputVal(!inputVal);
          }}
          type="checkbox"
          name={item.name}
          readOnly={isEdit ? !item.is_editable : false}
        />
        {item.label}
      </CheckBoxLabel>
    </StepInputWrapper>
  );
};
