import React, { Fragment, useEffect, useState } from 'react';
import { ModalFooter, ModalHeader, Sort } from '../style';
import { styled } from 'styled-components';
import ModalMain from '..';
import { getResultFilter } from '@/components/listing/style';
import { device } from '@/styles/break-points';
import { convertObjectToParam } from '@/utils/common';
import { SortItems } from '@/utils/listing';
import { InputItem, InputOption } from '@/components/common/form';
import { Title } from '@/components/common/form/style';

const fieldRenderBox = ['job_type', 'contract_type', 'salary'];
const fieldRenderItem = ['experience', 'gender', 'education'];
const fieldRenderSort = ['sort'];

const Wrapper = styled.ul`
  list-style: none;
  padding: 16px;
  overflow: auto;
  height: 620px;

  ${device.down.md`
    max-height: 70vh;
  `}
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

  const [activeSubModal, setActiveSubModal] = useState(false);
  const [inputSub, setInputSub] = useState();
  const [currentItem, setCurrentItem] = useState();
  const [recordFilterTotal, setRecordFilterTotal] = useState(recordFilter);
  const [resultsFilterTotal, setResultsFilterTotal] = useState(resultsFilter);
  const [countTotal, setCountTotal] = useState(0);
  const [isIndex, setIsIndex] = useState(0);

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
        <InputOption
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

          <InputItem
            key={id}
            data={item?.items}
            recordFilterTotal={recordFilterTotal}
            setRecordFilterTotal={setRecordFilterTotal}
            item={item}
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
            isIndex={isIndex}
            setIsIndex={setIsIndex}
          />
        </Fragment>
      );
    }

    return null;
  });

  const onSubmit = () => {
    setRecordFilter({ ...recordFilterTotal });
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
    setIsIndex(0);
  };

  return (
    <>
      <ModalHeader
        label="Bộ lọc"
        onClose={() => setActive(false)}
        isAll={true}
      />

      <Wrapper>
        <Title isPadding={true}>Thông tin công việc</Title>
        {listAll}
      </Wrapper>

      <ModalFooter onSubmit={onSubmit} onReset={onReset} count={countTotal} />

      {activeSubModal && (
        <ModalMain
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
