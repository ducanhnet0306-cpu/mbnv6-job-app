import React, { Fragment, useEffect, useState } from 'react';
import { Ability, FilterItem, ModalFooter, Sort } from '../style';
import { styled } from 'styled-components';
import { getResultFilter } from '@/components/listing/style';
import { convertObjectToParam } from '@/utils/common';
import { SortItems } from '@/utils/listing';
import { useAppContext } from '@/context';
import Popup, { PopupType } from '@/components/common/popup';
import { FilterModal } from '..';

const fieldRenderBox = ['job_type', 'contract_type', 'salary'];
const fieldRenderItem = ['experience', 'gender', 'education'];
// TODO: Giai đoạn này ẩn sort, sau này mở lại sort uncomment.
const fieldRenderSort = []; // ['sort'];

const Wrapper = styled.ul`
  list-style: none;
  padding: 16px;
  overflow: auto;
`;

const Title = styled.div`
  font-size: 14px;
  font-weight: 700;
  line-height: 22.5px;
  padding-bottom: ${props => (props.isPadding ? '16px;' : '5px;')};
`;

export const ModalAll = props => {
  const {
    setActive,
    recordFilter,
    setRecordFilter,
    filterConfig,
    options,
    apiCodeGetData,
    resultsFilter
  } = props;
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [activeSubModal, setActiveSubModal] = useState(false);
  const [inputSub, setInputSub] = useState();
  const [currentItem, setCurrentItem] = useState();
  const [recordFilterTotal, setRecordFilterTotal] = useState(recordFilter);
  const [resultsFilterTotal, setResultsFilterTotal] = useState(resultsFilter);
  const [countTotal, setCountTotal] = useState(0);

  const listFilterAll = filterConfig.filters;

  //** Effects */
  useEffect(() => {
    setRecordFilterTotal(recordFilter);
  }, [recordFilter]);

  useEffect(() => {
    let recordTemp = { ...recordFilterTotal };
    const qs = convertObjectToParam(recordTemp);
    getResultFilter(qs, setResultsFilterTotal);

    if (filterConfig.ids.length > 0) {
      let count = 0;
      for (const key in listFilterAll) {
        let field = listFilterAll[key].field;
        if (field in recordFilterTotal && listFilterAll[key].popup) {
          count++;
        }
      }
      setCountTotal(count);
    }
  }, [recordFilterTotal]);

  //** Functions */
  const listAll = filterConfig.ids.map(id => {
    const item = listFilterAll[id];

    if (fieldRenderBox.includes(item.field)) {
      return (
        <FilterItem
          key={id}
          listFilterAll={listFilterAll}
          item={item}
          setInput={setInputSub}
          setCurrentItem={setCurrentItem}
          setActiveSubModal={setActiveSubModal}
          filterConfig={filterConfig}
          recordFilterTotal={recordFilterTotal}
          setRecordFilterTotal={setRecordFilterTotal}
          resultsFilterTotal={resultsFilterTotal}
        />
      );
    }

    if (fieldRenderItem.includes(item.field)) {
      return (
        <Fragment key={id}>
          <Title>{item.label}</Title>

          <Ability
            key={id}
            data={item?.items}
            recordFilterTotal={recordFilterTotal}
            setRecordFilterTotal={setRecordFilterTotal}
            item={item}
            isMobile={isMobile}
          />
        </Fragment>
      );
    }

    if (fieldRenderSort.includes(item.field)) {
      return (
        <Fragment key={id}>
          <Title>{item.label}</Title>
          <Sort
            key={id}
            data={SortItems}
            recordFilterTotal={recordFilterTotal}
            setRecordFilterTotal={setRecordFilterTotal}
            item={item}
          />
        </Fragment>
      );
    }

    return null;
  });

  const onSubmit = () => {
    setRecordFilter({ ...recordFilterTotal, q: '' });
    setActive(false);
  };

  const onReset = () => {
    let temp = { ...recordFilterTotal };
    Object.keys(listFilterAll).forEach(key => {
      if (listFilterAll[key].popup) {
        let field = listFilterAll[key].field;
        delete temp[field];
      }
    });
    setRecordFilterTotal(temp);
  };

  return (
    <>
      <Popup
        headerConfig={{ title: 'Bộ lọc' }}
        onClose={() => setActive(false)}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        height={isMobile ? '100%' : '620px'}
        open
        closeWhenClickOutside={activeSubModal ? false : true}
        body={
          <Wrapper>
            <Title isPadding={true}>Thông tin công việc</Title>
            {listAll}
          </Wrapper>
        }
        footer={
          <ModalFooter
            onSubmit={onSubmit}
            onReset={onReset}
            count={countTotal}
          />
        }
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
          recordFilter={recordFilterTotal}
          setRecordFilter={setRecordFilterTotal}
          item={currentItem}
          options={options}
          apiCodeGetData={apiCodeGetData}
          resultsFilter={resultsFilterTotal}
        />
      )}
    </>
  );
};
