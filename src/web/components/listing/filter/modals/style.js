import { styled } from 'styled-components';
import { device } from '@/styles/break-points';
import { Fragment } from 'react';
import {
  ModalAll,
  ModalGroup,
  ModalList,
  ModalListGroup,
  ModalSlider
} from './modal-type';
import { Logo } from '@/components/layout/header/header-top/style';
import { Checkbox } from '@/components/common/form';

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

//** Filter classified component */
const CheckboxWrapper = styled.ul`
  list-style: none;
  display: flex;
  gap: 8px;

  ${device.down.md`
    flex-direction: column;
  `}
`;

export const Sort = props => {
  const {
    data,
    recordFilterTotal,
    setRecordFilterTotal,
    item,
    isIndex,
    setIsIndex
  } = props;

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
            <Checkbox
              child={child}
              onClick={() => handleClick(child, index)}
              className={isIndex == index && 'active'}
            />
          </Fragment>
        ))}
      </CheckboxWrapper>
    </>
  );
};
