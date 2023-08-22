import React, { useEffect, useState } from 'react';
import { ModalHeader } from '../style';
import { styled } from 'styled-components';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import { CheckboxItem } from './slider';
import { removeAccents } from '@/utils/common';
import { Constant } from '@/resources';

export const InputWrapper = styled.div`
  padding: 0px 16px;
  margin: 16px;
  display: flex;
  align-items: center;
  gap: 4px;
  outline: none;
  padding-right: 40px;
  background-color: #f7f7f7;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  transition: all 0.1s;
`;

export const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 48px;
  background-color: #f7f7f7;
  font-size: 14px;
  color: #777777;
  font-weight: normal;
`;

export const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') center center no-repeat;
  width: 24px;
  height: 24px;
  cursor: pointer;
`;

export const ContentWrapper = styled.div`
  height: calc(100% - 155px);
  display: flex;
  flex-direction: column;
  overflow: auto;
  margin-right: 10px;
  padding-right: 10px;
  list-style: none;

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: #dadcdf;
    border-left: 2px solid white;
    border-right: 2px solid white;
  }

  &::-webkit-scrollbar-thumb {
    background: #b1b3b5;
    border-radius: 8px;
    background-clip: padding-box;
  }
`;

export const Content = styled.div`
  font-size: 13px;
  line-height: 19.5px;
  font-weight: 400;

  &.active {
    color: #084ab9;
  }
`;

export const ImageWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px 16px;
  cursor: pointer;
  height: 40px;
  min-height: 40px;
`;

export const ImageTickBlue = styled.div`
  &.active {
    background: url('/icons/tick-blue.svg') center center no-repeat;

    width: 20px;
    height: 20px;
  }
`;

const CheckboxWrapper = styled.div`
  padding: 0px 0px 0px 16px;
`;

export const ModalList = props => {
  const {
    item,
    setActive,
    setActiveSubModal,
    options,
    apiCodeGetData,
    recordFilter,
    setRecordFilter
  } = props;

  const [isIndex, setIsIndex] = useState(-1);
  const [dataSearch, setDataSearch] = useState([]);
  const [listSearch, setListSearch] = useState([]);

  /** Effects */
  useEffect(() => {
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

  /** Functions */
  const closeModal = () => {
    setActiveSubModal(false);
  };

  const handleClick = (child, index) => {
    setIsIndex(index);
    let recordFilterTemp = { ...recordFilter };
    recordFilterTemp[item.field] = child.id;
    setRecordFilter(recordFilterTemp);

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
      <ModalHeader
        label={item.label}
        setActive={setActive}
        onClose={closeModal}
      />

      <InputWrapper>
        <ButtonSearch />
        <Input placeholder={`Tìm ${item.label}`} onChange={search} />
      </InputWrapper>

      <ContentWrapper>
        {item.is_all && (
          <>
            <ImageWrapper>
              <Content className={recordFilter[item.field] ? '' : 'active'}>
                Tất cả
              </Content>
              <ImageTickBlue
                className={recordFilter[item.field] ? '' : 'active'}
              ></ImageTickBlue>
            </ImageWrapper>

            <LineHR />
          </>
        )}
        {listSearch.map((child, index) => (
          <>
            {listSearch.length > 10 ? (
              <>
                <ImageWrapper
                  key={child.id}
                  onClick={() => handleClick(child, index)}
                >
                  <Content
                    className={
                      recordFilter[item.field] == child.id
                        ? 'active'
                        : !recordFilter[item.filed] &&
                          index == 0 &&
                          item.field == Constant.filters.field.sort
                        ? 'active'
                        : ''
                    }
                  >
                    {child.name}
                  </Content>
                  <ImageTickBlue
                    className={
                      recordFilter[item.field] == child.id
                        ? 'active'
                        : !recordFilter[item.filed] &&
                          index == 0 &&
                          item.field == Constant.filters.field.sort
                        ? 'active'
                        : ''
                    }
                  ></ImageTickBlue>
                </ImageWrapper>

                <LineHR />
              </>
            ) : (
              <CheckboxWrapper>
                <CheckboxItem
                  key={child.id}
                  onClick={() => handleClick(child, index)}
                  className={
                    recordFilter[item.field] == child.id
                      ? 'active'
                      : !recordFilter[item.filed] &&
                        index == 0 &&
                        item.field == Constant.filters.field.sort
                      ? 'active'
                      : ''
                  }
                >
                  <span>{child.name}</span>
                </CheckboxItem>
              </CheckboxWrapper>
            )}
          </>
        ))}
      </ContentWrapper>
    </>
  );
};
