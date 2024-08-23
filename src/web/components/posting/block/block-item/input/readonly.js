import styled from 'styled-components';
import { useEffect, useState } from 'react';

import { Constant } from 'resources';
import { Label } from 'components/common/form';
import { device } from 'styles/break-points';
import { validationsPostings } from 'utils/validation';
import { useAppContext } from '@/context';

const Input = styled.input`
  padding: 13px 9px 13px 13px;
  display: block;
  min-width: 0px;
  width: 100%;
  height: 100%;
  border: 0px;
  background-color: transparent;
  padding-right: 40px;
  ${device.down.lg`
    font-size: 14px;
  `}
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #212325;
`;

const InputWrapper = styled.div`
  width: calc(100% - 4px);
  margin-bottom: 24px;
  height: 46px;
  border: 1px solid #dadcdf;
  border-radius: 8px;
  position: relative;
  transition: all 0.2s;
  cursor: not-allowed;
  background: #f4f3f6;
`;

const InputPlaceholder = styled.span`
  position: absolute;
  left: 0;
  top: 0;
  padding: 0 10px;
  background: #fff;
  font-size: 12px;
  color: #b1b3b5;
  transform: translate(14px, -12px);
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  span {
    color: #c8152b;
  }
  background: linear-gradient(to bottom, var(--state-white), #f4f3f6);
  color: #b1b3b5;
`;

const LabelTitle = styled.p`
  font-weight: 700;
  font-size: 14px;
  color: #454749;
  margin-bottom: 33px;
  margin-right: 8px;
  margin-top: 5px;
`;

const LabelWrapper = styled(Label)`
  display: flex;
  align-items: center;
  cursor: pointer;
  p {
    margin-left: 5px;
  }
`;

const RadioWrapper = styled.div`
  padding: 6px 0px;
  input {
    background-color: var(--state-white);
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    border: 1px solid var(--cement-light);
    appearance: none;
    margin: 0px 4px 0px 0px;
    padding: 0;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    &:checked {
      background-color: var(--default);
      border-color: var(--state-white);
      box-shadow: 0 0 0 1px rgb(255 100 30) !important;
      border: 4px solid var(--state-white) !important;
      &:disabled {
        outline-color: var(--cement-light) !important;
      }
    }
  }
  label {
    font-size: 16px;
    font-weight: 400;
    color: var(--cement-darker);
  }
`;

const InputRadioWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 24px;
  label {
    font-size: 14px;
    color: var(--cement-darker);
  }
  label > span {
    color: var(--state-negative);
    margin-left: 4px;
  }
`;

export const InputReadOnly = props => {
  const { item, register, record, setRecord, userInfo, isEdit } = props;
  const [listPhone, setListPhone] = useState([]);
  const {
    state: {
      common: { isMobile },
      user: { self }
    }
  } = useAppContext();

  useEffect(() => {
    console.log('userInfo >>', userInfo);
  }, []);

  useEffect(() => {
    if (!record[Constant.posting.anonymous]) {
      let list = [];
      if (userInfo.default_phone) {
        list.push(userInfo.default_phone);
      }
      if (userInfo.sub_phone_1) {
        list.push(userInfo.sub_phone_1);
        if (userInfo.sub_phone_2) {
          list.push(userInfo.sub_phone_2);
        }
      }
      if (
        !list.includes(record[item.name]) &&
        item.name == Constant.posting.phone
      ) {
        let temp = { ...record };
        temp[item.name] = userInfo.default_phone;
        setRecord(temp);
      }
      setListPhone(list);
    }
  }, []);

  useEffect(() => {
    console.log('record >>', record);
  }, [record]);

  if (item.name == Constant.posting.name) {
    return (
      <InputWrapper>
        <InputPlaceholder isShow={true}>
          {item.label} <span>*</span>
        </InputPlaceholder>
        <Input
          readOnly={true}
          value={record[item.name] ?? ''}
          hidden={item.is_hidden}
        />
      </InputWrapper>
    );
  }

  const onChangeValue = e => {
    let temp = { ...record };
    temp[item.name] = e.target.value;
    setRecord(temp);
  };

  const PhoneList = () => {
    if (isEdit) {
      return (
        <InputWrapper>
          <InputPlaceholder isShow={true}>
            {item.label} <span>*</span>
          </InputPlaceholder>
          <Input readOnly={true} value={record.phone} hidden={item.is_hidden} />
        </InputWrapper>
      );
    }

    return (
      <>
        <LabelTitle>{item.label}</LabelTitle>
        <InputRadioWrapper onChange={onChangeValue}>
          {listPhone.length > 0
            ? listPhone.map((phone, index) => {
                return (
                  <RadioWrapper key={index}>
                    <LabelWrapper>
                      <input
                        type="radio"
                        value={phone}
                        checked={record.phone == phone}
                        onChange={() => {}}
                      />
                      <p>{phone}</p>
                    </LabelWrapper>
                  </RadioWrapper>
                );
              })
            : null}
        </InputRadioWrapper>
      </>
    );
  };

  return (
    <>
      {record[Constant.posting.anonymous] ? (
        <InputWrapper>
          <InputPlaceholder isShow={true}>
            {item.label} <span>*</span>
          </InputPlaceholder>
          <Input value={record.phone} hidden={item.is_hidden} disabled={true} />
        </InputWrapper>
      ) : (
        <>
          {userInfo.sub_phone_1 ? (
            <PhoneList />
          ) : (
            <InputWrapper>
              <InputPlaceholder isShow={true}>
                {item.label} <span>*</span>
              </InputPlaceholder>
              <Input
                {...register(item.name)}
                readOnly={true}
                value={record.phone}
                hidden={item.is_hidden}
                disabled={true}
              />
            </InputWrapper>
          )}
        </>
      )}
    </>
  );
};
