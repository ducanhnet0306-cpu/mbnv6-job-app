import { styled } from 'styled-components';
import { device } from '@/styles/break-points';
import { Fragment, useEffect, useState } from 'react';
import {
  ModalAll,
  ModalGroup,
  ModalList,
  ModalListGroup,
  ModalSlider
} from './modal-type';
import { updateLabel } from '../style';
import { Logo } from '@/components/layout/header/header-top/style';

export const ModalWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

//** Modal header */
const TitleWrapper = styled.div`
  color: var(--rug-darkest);
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 16px;
  border-bottom: 1px solid var(--cement-lighter);
  h6 {
    font-size: 18px;
    color: var(--cement-darkest);
    font-weight: bold;
    line-height: 24px;
  }
`;

const CloseButton = styled.button`
  background: url('/icons/x-button.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

const BackButton = styled.button`
  background: url('/icons/chevron-left.svg') center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

export const ModalHeader = props => {
  const { label, onClose, isAll } = props;
  return (
    <>
      <TitleWrapper>
        <div>{!isAll && <BackButton onClick={onClose} />}</div>
        {label ? <h6>{label}</h6> : <Logo />}

        <div>{isAll && <CloseButton onClick={onClose} />}</div>
      </TitleWrapper>
    </>
  );
};

//** Modal content */
export const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 16px;
  cursor: pointer;
  height: 51px;
  border: 1px solid #dadcdf;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s;

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => props.isDisable && 'cursor: not-allowed;'}
  ${props => props.isDisable && 'background: #F4F3F6;'}
`;

export const InputPlaceholder = styled.span`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 14px;
      background: none;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #B1B3B5;
    ${props.isDisable ? 'cursor: not-allowed;' : ''}
  `
      : `
    left: 0;
    top: 25px;
    font-size: 14px;
  `}
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  span {
    color: red;
    margin-left: 2px;
  }
  &.disable {
    color: #212325;
  }
`;

const InputSelectWrapper = styled.div`
  padding: 13px 0px 13px 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  border: 0px;
  cursor: pointer;

  .value {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    width: 100%;
    margin-top: 16px;
    line-height: 21px;
    ${props => props.isDisable && 'color: #212325;'}
  }
  ${props => props.isDisable && 'pointer-events: none;'}
`;

const IconWrapper = styled.button`
  border: 0;
  cursor: pointer;
  width: 44px;
  height: 44px;
  background: transparent;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    pointer-events: none;
    width: 15px;
    height: 15px;
    background: url('/icons/arrow-right.svg') center center no-repeat;
  }

  ${props => props.isDisable && 'cursor: not-allowed;'}
`;

export const InputSelect = props => {
  const { value, handleClick, isDisable } = props;

  return (
    <InputSelectWrapper onClick={handleClick} isDisable={isDisable}>
      <span className="value">{value}</span>

      <IconWrapper isDisable={isDisable}>
        <span className="icon"></span>
      </IconWrapper>
    </InputSelectWrapper>
  );
};

/** Modal footer */
const FooterWrapper = styled.div`
  display: flex;
  position: sticky;
  bottom: 0;
  padding: 12px 16px;
  width: 100%;
  background: #fff;
  justify-content: space-between;
  border-top: 1px solid #ebebf0;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
  z-index: 10;
  ${device.down.lg`
    position: fixed;
  `}

  ${device.down.md`
      width: 100vw;
  `}
`;

const BtnReset = styled.button`
  border: 1px solid #0671ca;
  border-radius: 8px;
  font-weight: 700;
  font-size: 16px;
  color: #0671ca;
  background: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px;
  width: 120px;
  height: 39px;

  &:disabled {
    opacity: 0.2;
    cursor: not-allowed;
  }
`;

const BtnSubmit = styled.button`
  border: 1px solid #084ab9;
  border-radius: 8px;
  font-weight: 700;
  font-size: 16px;
  color: white;
  background: #084ab9;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px;
  width: calc(100% - 128px);
  height: 39px;
`;

export const ModalFooter = props => {
  const { isActiveSubModal, onSubmit, onReset, count } = props;

  return (
    <>
      <FooterWrapper isActiveSubModal={isActiveSubModal}>
        <BtnReset onClick={onReset} disabled={count == 0}>
          Đặt lại
        </BtnReset>
        <BtnSubmit onClick={onSubmit}>
          Áp dụng {count > 0 && `(${count})`}
        </BtnSubmit>
      </FooterWrapper>
    </>
  );
};

/** Modal type */
export const InputType = props => {
  const {
    input,
    setInput,
    inputSub,
    setActive,
    isActiveSubModal,
    setActiveSubModal,
    filterConfig,
    resultsFilter,
    recordFilter,
    setRecordFilter,
    item,
    apiCodeGetData,
    options,
    citiesConfig,
    listName,
    setListName
  } = props;

  return (
    <>
      {
        {
          all: (
            <ModalAll
              setInput={setInput}
              setActive={setActive}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              inputSub={inputSub}
              isActiveSubModal={isActiveSubModal}
              options={options}
              apiCodeGetData={apiCodeGetData}
              resultsFilter={resultsFilter}
            />
          ),
          list: (
            <ModalList
              setInput={setInput}
              input={input}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              item={item}
              options={options}
              apiCodeGetData={apiCodeGetData}
            />
          ),
          group: (
            <ModalGroup
              setInput={setInput}
              setActive={setActive}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              item={item}
              options={options}
              apiCodeGetData={apiCodeGetData}
              citiesConfig={citiesConfig}
              resultsFilter={resultsFilter}
            />
          ),
          list_group: (
            <ModalListGroup
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              options={options}
              item={item}
              citiesConfig={citiesConfig}
              apiCodeGetData={apiCodeGetData}
              listName={listName}
              setListName={setListName}
            />
          ),
          slider: (
            <ModalSlider
              isActiveSubModal={isActiveSubModal}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
              setRecordFilter={setRecordFilter}
              item={item}
            />
          )
        }[input]
      }
    </>
  );
};

//** Filter item */
export const FilterItem = props => {
  const {
    setInput,
    item,
    filterConfig,
    setActiveSubModal,
    setCurrentItem,
    recordFilterTotal,
    setRecordFilterTotal,
    resultsFilterTotal
  } = props;

  const [label, setLabel] = useState('');

  /** Effects */
  useEffect(() => {
    updateLabel(
      resultsFilterTotal?.filters,
      item,
      filterConfig,
      recordFilterTotal,
      setLabel,
      true
    );
  }, [resultsFilterTotal, recordFilterTotal]);

  //** Functions */
  const handleClick = () => {
    setInput(item.input);
    setActiveSubModal(true);
    setCurrentItem(item);
    updateLabel(
      resultsFilterTotal?.filters,
      item,
      filterConfig,
      recordFilterTotal,
      setLabel,
      true
    );
  };

  if (!item.popup) {
    return null;
  }

  return (
    <>
      <InputWrapper>
        <InputPlaceholder isShow={label != ''}>
          {item.label}
          <span>*</span>
        </InputPlaceholder>
        <InputSelect
          value={label}
          isDisable={false}
          handleClick={handleClick}
        />
      </InputWrapper>
    </>
  );
};

//** Ability component */
const AbilityWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding-bottom: 16px;
`;

const AbilityItemDetail = styled.div`
  width: fit-content;
  padding: 4px 16px 4px 16px;
  border-radius: 16px;
  background: #f4f3f6;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;

  &:hover {
    background: #edf8fc;
    color: #084ab9;
  }

  &.active {
    background: #edf8fc;
    color: #084ab9;
  }
`;

const AbilityItem = props => {
  const { item, handleClick, active } = props;

  return (
    <>
      <AbilityItemDetail
        className={active && 'active'}
        onClick={handleClick}
        key={item.id}
      >
        {item.name}
      </AbilityItemDetail>
    </>
  );
};

export const Ability = props => {
  const { data, recordFilterTotal, setRecordFilterTotal, item } = props;

  /** Function */
  const handleClick = (child, index) => {
    let recordFilterTemp = { ...recordFilterTotal };
    recordFilterTemp[item.field] = child.id;
    setRecordFilterTotal(recordFilterTemp);
  };

  return (
    <>
      <AbilityWrapper>
        {data.map(child => (
          <AbilityItem
            key={child.id}
            item={child}
            handleClick={() => handleClick(child)}
            active={recordFilterTotal[item.field] == child.id ? true : false}
          />
        ))}
      </AbilityWrapper>
    </>
  );
};

//** Filter classified component */
const CheckboxWrapper = styled.ul`
  list-style: none;
  display: flex;
  gap: 8px;

  ${device.down.md`
    flex-direction: column;
  `}
`;

const CheckboxItem = styled.li`
  cursor: pointer;
  font-size: 16px;
  line-height: 22px;
  background: url('/icons/radio-uncheck.svg') left center no-repeat;

  &.active {
    background: url('/icons/radio-check.svg') left center no-repeat;
  }

  span {
    margin-left: 25px;
    font-size: 14px;
    line-height: 21px;
  }
`;

export const Sort = props => {
  const { data, recordFilterTotal, setRecordFilterTotal, item } = props;

  const [isIndex, setIsIndex] = useState(0);

  /** Function */
  const handleClick = (child, index) => {
    let recordFilterTemp = { ...recordFilterTotal };
    recordFilterTemp[item.field] = child.id;
    setRecordFilterTotal(recordFilterTemp);
    setIsIndex(index);
  };

  return (
    <>
      <CheckboxWrapper>
        {data.map((child, index) => (
          <Fragment key={child.id}>
            <CheckboxItem
              key={child.id}
              onClick={() => handleClick(child, index)}
              className={isIndex == index && 'active'}
            >
              <span>{child.name}</span>
            </CheckboxItem>
          </Fragment>
        ))}
      </CheckboxWrapper>
    </>
  );
};
