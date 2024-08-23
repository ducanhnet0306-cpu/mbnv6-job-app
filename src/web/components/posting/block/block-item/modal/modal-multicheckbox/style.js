import { useEffect, useState } from 'react';
import styled from 'styled-components';

import { Resources } from 'resources';
import { device } from 'styles/break-points';
import { removeAccents } from 'utils/common';
import { CheckBox } from 'components/common/form';

const TitleWrapper = styled.div`
  color: var(--rug-darkest);
  display: flex;
  width: 100%;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--cement-lighter);
  a {
    cursor: pointer;
    color: var(--default);
  }
`;

const IconWrapper = styled.button`
  background: url(${Resources.icon.staticUrl}/images/icon/24/close/lineal.svg)
    center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;
const CheckboxItem = styled.li`
  width: 100%;
  border-bottom: 1px solid var(--cement-lighter);
  &:last-child {
    border-bottom: none;
  }
  label {
    width: 100%;
    display: flex;
    align-items: center;
    padding: 10px;
    justify-content: space-between;
    cursor: pointer;
    input {
      border: 2px solid var(--cement-light);
      width: 24px;
      height: 24px;
    }
  }
`;

const ContentWrapper = styled.ul`
  max-height: 75vh;
  margin-top: 24px;
  width: 100%;
  ${device.up.lg`
    height: 400px;
  `}
`;

const EmptyWrapper = styled.div`
  text-align: center;
`;

/* Input Search */
export const InputWrapper = styled.div`
  margin-top: 20px;
  position: relative;
  width: 100%;
`;
export const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 48px;
  outline: none;
  padding-left: 24px;
  background-color: var(--state-white);
  border: 1px solid var(--cement-light);
  border-radius: 24px;
  font-size: 16px;
  color: var(--cement-dark);
  font-weight: normal;
  box-shadow: 0px 0px 0px 4px var(--cement-lightest);
  transition: all 0.1s;
  padding-right: 50px;
  cursor: text;
`;
export const ButtonSearch = styled.button`
  background: url(${Resources.icon.staticUrl}/images/icon/20/search/grey.svg)
    no-repeat;
  width: 30px;
  height: 30px;
  position: absolute;
  top: 13px;
  right: 12px;
  cursor: pointer;
`;

const ButtonSubmit = styled.button`
  width: 100%;
  background: var(--rug-default);
  font-size: 16px;
  color var(--state-white);
  text-align: center;
  border-radius: 24px;
  cursor: pointer;
  height: 40px;
`;

const ModalWrapper = styled.div`
  position: relative;
`;

export const ModalContent = props => {
  const { options, setActive, record, setRecord, item, setValue, clearErrors } =
    props;
  const [listFind, setListFind] = useState([]);
  const [values, setValues] = useState(record[item.name] ?? []);

  useEffect(() => {
    setListFind(options);
  }, [options]);

  const setCheckbox = value => {
    let valuesTemp = [...values];
    if (valuesTemp.includes(value.id)) {
      valuesTemp = valuesTemp.filter(item => item !== value.id);
    } else {
      valuesTemp.push(value.id);
    }
    setValues(valuesTemp);
  };

  useEffect(() => {
    setValue(item.name, values);
    let recordTemp = { ...record };
    recordTemp[item.name] = values;
    clearErrors(item.name);
    setRecord(recordTemp);
  }, [values]);

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let findingList = options.filter(element => {
      const name = removeAccents(element.name);
      return name.includes(keyword);
    });
    setListFind(findingList);
  };

  return (
    <ModalWrapper>
      <TitleWrapper>
        <div></div>
        <h6>{item.label}</h6>
        <IconWrapper type="button" onClick={() => setActive(false)} />
      </TitleWrapper>
      {options.length == 0 ? (
        <EmptyWrapper>
          <img
            src={`${Resources.icon.staticUrl}/images/listing-not-found.png`}
            alt=""
          />
          <p>Không có bất kỳ {item.label} nào.</p>
        </EmptyWrapper>
      ) : (
        <>
          <InputWrapper>
            <Input
              placeholder={'Nhập để tìm ' + item.label}
              onChange={search}
            />
            <ButtonSearch type="button" />
          </InputWrapper>
          <ContentWrapper className="mb-scroll-y">
            {listFind.map(value => {
              return (
                <CheckboxItem key={value.id}>
                  <label>
                    <span>{value.name}</span>
                    <CheckBox
                      type="checkbox"
                      checked={values.includes(value.id)}
                      onChange={() => setCheckbox(value)}
                      name={value.name}
                    />
                  </label>
                </CheckboxItem>
              );
            })}
          </ContentWrapper>
          <ButtonSubmit onClick={() => setActive(false)}>Áp dụng</ButtonSubmit>
        </>
      )}
    </ModalWrapper>
  );
};
