import React, { useEffect, useState } from 'react';
import { InputPlaceholder, InputWrapper, ModalFooter } from '../style';
import { styled } from 'styled-components';
import { InputSelect } from '@/components/common/form';
import { PopupType } from '@/components/common';
import Popup from '@/components/common/popup';
import { useAppContext } from '@/context';
import { FilterModal } from '..';

const ModalContent = styled.div`
  padding: 16px;

  h3 {
    font-size: 15px;
    line-height: 22.5px;
    font-weight: 700;
  }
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
    resultsFilterGroup,
    listName
  } = props;

  const [isDisable, setIsDisable] = useState(item.group_name ? false : true);
  const [inputValue, setInputValue] = useState(listName[item.field]);

  /** Effect */
  useEffect(() => {
    if (listName[item.field]) {
      setInputValue(listName[item.field]);
    } else {
      setInputValue('');
    }
  }, [listName]);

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

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [activeSubModal, setActiveSubModal] = useState(false);
  const [recordGroup, setRecordGroup] = useState({ ...recordFilter });
  const [inputSub, setInputSub] = useState();
  const [currentItem, setCurrentItem] = useState();
  const [listName, setListName] = useState({});

  /** Effects */
  useEffect(() => {
    apiCodeGetData[item.ds.code](recordGroup, item);
  }, [item]);

  // useEffect(() => {
  useEffect(() => {
    if (resultsFilter.filters) {
      let temp = { ...listName };
      Object.keys(resultsFilter.filters).forEach(field => {
        temp[field] = resultsFilter.filters[field].value;
      });
      setListName(temp);
    }
  }, [recordFilter]);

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
    setListName({});
    let recordTemp = { ...recordGroup };
    delete recordTemp[item.field];
    item.dependents.forEach(id => {
      delete recordTemp[filterConfig.filters[id].field];
    });
    setRecordGroup(recordTemp);
  };

  return (
    <>
      <Popup
        headerConfig={{ title: 'Địa điểm' }}
        onClose={() => setActive(false)}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        height={isMobile ? '100%' : '620px'}
        open
        closeWhenClickOutside={activeSubModal ? false : true}
        body={
          <ModalContent>
            <h3>Chọn địa điểm</h3>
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
                  listName={listName}
                  setListName={setListName}
                />
              ))}
            </GroupWrapper>
          </ModalContent>
        }
        footer={<ModalFooter onSubmit={onSubmit} onReset={onReset} />}
      />

      {activeSubModal && (
        <FilterModal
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
