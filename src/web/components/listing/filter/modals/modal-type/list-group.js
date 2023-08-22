import React, { useEffect, useLayoutEffect, useState } from 'react';
import {
  ButtonSearch,
  Content,
  ContentWrapper,
  ImageTickBlue,
  ImageWrapper,
  Input,
  InputWrapper
} from './list';
import { ModalHeader } from '../style';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import { removeAccents } from '@/utils/common';

export const ModalListGroup = props => {
  const {
    options,
    setActiveSubModal,
    item,
    citiesConfig,
    apiCodeGetData,
    recordFilter,
    setRecordFilter,
    listName,
    setListName,
    filterConfig
  } = props;

  const [isIndex, setIsIndex] = useState(0);
  const [dataSearch, setDataSearch] = useState([]);
  const [listSearch, setListSearch] = useState([]);

  /** Effects */
  useLayoutEffect(() => {
    if (item.items) {
      setDataSearch(item.items);
      setListSearch(item.items);
    } else {
      apiCodeGetData[item.ds.code](recordFilter, item);
    }
  }, [item]);

  useEffect(() => {
    if (!item.items) {
      setDataSearch(options);
      setListSearch(options);
    }
  }, [options]);

  /** Function */
  const handleClick = (index, child) => {
    setIsIndex(index);
    let recordTemp = { ...recordFilter };
    let listTemp = { ...listName };
    if (item.dependents) {
      item.dependents.forEach(id => {
        let field = filterConfig.filters[id].field;
        delete recordTemp[field];
        delete listTemp[field];
      });
    }
    recordTemp[item.field] = child.id;
    listTemp[item.field] = child.name;
    setRecordFilter(recordTemp);
    setListName(listTemp);
    setActiveSubModal(false);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let findingList = dataSearch.filter(element => {
      const name = removeAccents(element.name);
      return name.includes(keyword);
    });
    setListSearch(findingList);
  };

  return (
    <>
      <ModalHeader label="Khu vực" onClose={() => setActiveSubModal(false)} />

      <InputWrapper>
        <ButtonSearch />
        <Input placeholder={`Tìm ${item.label}`} onChange={search} />
      </InputWrapper>

      <ContentWrapper>
        {listSearch.map((child, index) => (
          <>
            <ImageWrapper
              key={child.id}
              onClick={() => handleClick(index, child)}
            >
              <Content className={isIndex == index && 'active'}>
                {child.name}
              </Content>
              <ImageTickBlue
                className={isIndex == index && 'active'}
              ></ImageTickBlue>
            </ImageWrapper>

            <LineHR />
          </>
        ))}
      </ContentWrapper>
    </>
  );
};
