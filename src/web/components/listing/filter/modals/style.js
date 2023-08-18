import { styled } from 'styled-components';
import { ModalAll } from './modal-type/all';
import { device } from '@/styles/break-points';
import { useState } from 'react';
import { ModalList } from './modal-type/list';
import ModalGroup from './modal-type/group';
import { ModalListGroup } from './modal-type/list-group';
import ModalCheckbox from './modal-type/checkbox';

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
  background: url('/icons/x-button.svg');
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

export const ModalHeader = props => {
  const { label, onClose } = props;
  return (
    <>
      <TitleWrapper>
        <div></div>
        <h6>{label}</h6>
        <CloseButton onClick={onClose} />
      </TitleWrapper>
    </>
  );
};

//** Modal content */
export const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 16px;
  cursor: pointer;
  height: 46px;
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
`;

export const InputPlaceholder = styled.span`
  position: absolute;
  ${props =>
    props.isShow
      ? `
      left: 0;
      top: 16px;
      background: #fff;
      font-size: 12px;
      color: #B1B3B5;
    ${props.isDisable ? 'cursor: not-allowed;' : ''}
  `
      : `
    left: 0;
    top: 24px;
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
    color: #c8152b;
  }
  &.disable {
    color: rgba(0, 0, 0, 0.15);
    span {
      color: rgba(0, 0, 0, 0.15);
    }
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
  background: transparent;
  cursor: pointer;

  .value {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    width: 100%;
    ${props => props.isDisable && 'color: rgba(0, 0, 0, 0.15);'}
  }
  ${props => props.isDisable && 'cursor: not-allowed;'}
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

  ${props => props.disabled && 'cursor: not-allowed;'}
`;

export const InputSelect = props => {
  const { value, handleClick, item, isDisable } = props;

  return (
    <InputSelectWrapper onClick={handleClick} isDisable={isDisable}>
      <span className="value">{value}</span>

      <IconWrapper disabled={isDisable}>
        <span className="icon"></span>
      </IconWrapper>
    </InputSelectWrapper>
  );
};

/** Modal footer */
const FooterWrapper = styled.div`
  display: flex;
  padding: 8px 8px 29px 8px;
  position: absolute;
  bottom: 0;
  width: 100%;
  justify-content: space-between;
  border-top: 1px solid #ebebf0;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
  z-index: 10;

  ${props =>
    props.isActiveSubModal &&
    `${device.down.md`
      margin-bottom: 50px;
  `}`}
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

  &:disabled {
    opacity: 0.2;
    cursor: not-allowed;
  }
`;

const BtnSubmit = styled.button`
  border: 1px solid #0671ca;
  border-radius: 8px;
  font-weight: 700;
  font-size: 16px;
  color: white;
  background: #0671ca;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px;
  width: calc(100% - 128px);
`;

export const ModalFooter = props => {
  const { isActiveSubModal } = props;

  return (
    <>
      <FooterWrapper isActiveSubModal={isActiveSubModal}>
        <BtnReset>Đặt lại</BtnReset>
        <BtnSubmit>Áp dụng</BtnSubmit>
      </FooterWrapper>
    </>
  );
};

/** Modal type */
export const InputType = props => {
  const {
    input,
    setInput,
    setActive,
    setActiveSubModal,
    label,
    setLabel,
    isActiveSubModal,
    filterConfig,
    recordFilter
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
              setLabel={setLabel}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
            />
          ),
          list: (
            <ModalList
              setInput={setInput}
              input={input}
              setActiveSubModal={setActiveSubModal}
              label={label}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
            />
          ),
          group: (
            <ModalGroup
              setInput={setInput}
              setActive={setActive}
              setActiveSubModal={setActiveSubModal}
              setLabel={setLabel}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
            />
          ),
          list_group: (
            <ModalListGroup
              label={label}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
            />
          ),
          checkbox: (
            <ModalCheckbox
              isActiveSubModal={isActiveSubModal}
              setActiveSubModal={setActiveSubModal}
              filterConfig={filterConfig}
              recordFilter={recordFilter}
            />
          )
        }[input]
      }
    </>
  );
};

//** Filter item */
export const FilterItem = props => {
  const { setInput, item, label, setActiveSubModal, setLabel } = props;

  //** Functions */
  const handleClick = () => {
    setInput('checkbox');
    setActiveSubModal(true);
    setLabel(label);
  };

  return (
    <>
      <InputWrapper>
        <InputPlaceholder isShow={false}>{label}</InputPlaceholder>
        <InputSelect
          value={item?.label}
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
  const { item, handleClick, active, index } = props;

  return (
    <>
      <AbilityItemDetail
        className={active && 'active'}
        onClick={() => handleClick(index)}
        key={item.id}
      >
        {item.name}
      </AbilityItemDetail>
    </>
  );
};

export const Ability = props => {
  const { data } = props;

  const [isIndex, setIsIndex] = useState(-1);

  /** Function */
  const handleClick = index => {
    setIsIndex(index);
  };

  return (
    <>
      <AbilityWrapper>
        {data.map((item, index) => (
          <AbilityItem
            item={item}
            handleClick={handleClick}
            active={isIndex == index}
            index={index}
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

export const FilterClassified = props => {
  const { data } = props;

  const [isIndex, setIsIndex] = useState(-1);

  /** Function */
  const handleClick = index => {
    setIsIndex(index);
  };

  return (
    <>
      <CheckboxWrapper>
        {data.map((item, index) => (
          <>
            <CheckboxItem
              key={item.id}
              onClick={() => handleClick(index)}
              className={isIndex == index && 'active'}
            >
              <span>{item.name}</span>
            </CheckboxItem>
          </>
        ))}
      </CheckboxWrapper>
    </>
  );
};
