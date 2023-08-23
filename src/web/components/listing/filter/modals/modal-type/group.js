import React, { useEffect, useState } from 'react';
import {
  InputPlaceholder,
  InputSelect,
  InputWrapper,
  ModalFooter,
  ModalHeader
} from '../style';
import { styled } from 'styled-components';
import ModalMain from '..';
import { updateLabel } from '../../style';
import { getResultFilter } from '@/components/listing/style';

const ModalContent = styled.div`
  padding: 8px 16px;
  height: 590px;
`;

const GroupWrapper = styled.div`
  height: 100%;
  padding-top: 16px;
`;

const getListRender = (item, filters) => {
  let list = [];
  list.push(item);
  if (item.dependents) {
    item.dependents.forEach(id => {
      if (id <= 2) {
        list.push(filters.filters[id]);
      }
    });
  }
  return list;
};

const GroupItem = props => {
  const {
    item,
    setInput,
    filterConfig,
    setCurrentItem,
    setActiveSubModal,
    recordFilter,
    resultsFilterGroup
  } = props;

  const [isDisable, setIsDisable] = useState(item.group_name ? false : true);
  const [inputValue, setInputValue] = useState('');

  /** Effect */
  useEffect(() => {
    updateLabel(
      resultsFilterGroup?.filters,
      item,
      filterConfig,
      recordFilter,
      setInputValue,
      true
    );
  }, [resultsFilterGroup, recordFilter]);

  useEffect(() => {
    if (item.parent) {
      let parent = filterConfig.filters[item.parent];
      setIsDisable(recordFilter[parent.field] ? false : true);
    }
  }, [recordFilter]);

  /** Functions */
  const handleClick = () => {
    setInput('list_group');
    setCurrentItem(item);
    setActiveSubModal(true);
    updateLabel(
      resultsFilterGroup?.filters,
      item,
      filterConfig,
      recordFilter,
      setInputValue,
      true
    );
  };

  return (
    <>
      <InputWrapper key={item.field} isDisable={isDisable}>
        <InputPlaceholder
          isShow={inputValue != ''}
          className={isDisable ? 'disable' : ''}
        >
          {item.label} <span>*</span>
        </InputPlaceholder>
        <InputSelect
          value={inputValue}
          isDisable={isDisable}
          handleClick={handleClick}
        />
      </InputWrapper>
    </>
  );
};

export const ModalGroup = props => {
  const {
    item,
    setActive,
    setInput,
    filterConfig,
    resultsFilter,
    recordFilter,
    setRecordFilter,
    options,
    apiCodeGetData,
    citiesConfig
  } = props;

  const [activeSubModal, setActiveSubModal] = useState(false);
  const [recordGroup, setRecordGroup] = useState({ ...recordFilter });
  const [resultsFilterGroup, setResultsFilterGroup] = useState(resultsFilter);
  const [inputSub, setInputSub] = useState();
  const [currentItem, setCurrentItem] = useState();
  const [listName, setListName] = useState({});
  const [count, setCount] = useState(0);

  /** Effects */
  useEffect(() => {
    apiCodeGetData[item.ds.code](recordGroup, item);
  }, [item]);

  // useEffect(() => {

  useEffect(() => {
    let recordTemp = { ...recordGroup };
    const qs = recordTemp;
    getResultFilter(qs, setResultsFilterGroup);
  }, [recordGroup]);

  useEffect(() => {
    setCount(recordGroup[item.field] ? 1 : 0);
  }, [recordGroup]);

  /** Functions */
  const listRender = getListRender(item, filterConfig);

  const onSubmit = () => {
    let list = [...item.dependents];
    list.push(filterConfig.fields[item.field]);
    let temp = { ...recordFilter };
    list.forEach(id => {
      let field = filterConfig.filters[id].field;
      if (!recordGroup[field]) {
        delete temp[field];
      } else {
        temp[field] = recordGroup[field];
      }
    });
    setRecordFilter(temp);
    setActive(false);
  };

  const onReset = () => {
    let recordTemp = { ...recordGroup };
    delete recordTemp[item.field];
    item.dependents.forEach(id => {
      delete recordTemp[filterConfig.filters[id].field];
    });
    setRecordGroup(recordTemp);
  };

  return (
    <>
      <ModalHeader
        label={item.group_name}
        setActive={setActive}
        onClose={() => setActive(false)}
      />

      <ModalContent>
        <GroupWrapper>
          {listRender.map(item => (
            <GroupItem
              key={item.field}
              item={item}
              filterConfig={filterConfig}
              setInput={setInputSub}
              setCurrentItem={setCurrentItem}
              setActiveSubModal={setActiveSubModal}
              recordFilter={recordGroup}
              resultsFilterGroup={resultsFilterGroup}
            />
          ))}
        </GroupWrapper>
      </ModalContent>

      <ModalFooter onSubmit={onSubmit} onReset={onReset} count={count} />

      {activeSubModal && (
        <ModalMain
          input={inputSub}
          setInput={setInputSub}
          isActive={activeSubModal}
          isActiveSubModal={activeSubModal}
          setActive={setActive}
          setActiveSubModal={setActiveSubModal}
          filterConfig={filterConfig}
          recordFilter={recordGroup}
          setRecordFilter={setRecordGroup}
          item={currentItem}
          options={options}
          apiCodeGetData={apiCodeGetData}
          citiesConfig={citiesConfig}
          listName={listName}
          setListName={setListName}
        />
      )}
    </>
  );
};
