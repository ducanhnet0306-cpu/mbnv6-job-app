import React, { Fragment, useEffect, useLayoutEffect, useState } from 'react';
import {
  ButtonSearch,
  Content,
  ContentWrapper,
  ImageTickBlue,
  ImageWrapper,
  Input,
  InputWrapper
} from './list';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import { removeAccents } from '@/utils/common';
import { Constant } from '@/resources';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';

export const ModalListGroup = props => {
  const {
    options,
    setActiveSubModal,
    item,
    apiCodeGetData,
    recordFilter,
    setRecordFilter,
    listName,
    setListName,
    filterConfig
  } = props;

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [dataSearch, setDataSearch] = useState([]);
  const [listSearch, setListSearch] = useState([]);
  const [valueInput, setValueInput] = useState();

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
  const handleClick = child => {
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

  const handleClickAll = () => {
    let recordTemp = { ...recordFilter };
    if (item.dependents) {
      item.dependents.forEach(id => {
        let field = filterConfig.filters[id].field;
        delete recordTemp[field];
      });
    }
    delete recordTemp[item.field];
    setRecordFilter(recordTemp);
    setListName('');
    setActiveSubModal(false);
  };

  const handleClickAllDistrict = () => {
    let recordTemp = { ...recordFilter };
    if (item.dependents) {
      item.dependents.forEach(id => {
        let field = filterConfig.filters[id].field;
        // setListName('');
        delete recordTemp[field];
      });
    }
    delete recordTemp[item.field];
    setRecordFilter(recordTemp);
    setListName({ ...listName, district_id: '' });
    setActiveSubModal(false);
  };

  const search = e => {
    const keyword = removeAccents(e.target.value);
    let findingList = dataSearch.filter(element => {
      const name = removeAccents(element.name);
      return name.includes(keyword);
    });
    setListSearch(findingList);
    setValueInput(e.target.value);
  };

  const renderContent = () => (
    <>
      <InputWrapper>
        <ButtonSearch />
        <Input placeholder={`Tìm ${item.label}`} onChange={search} />
      </InputWrapper>

      <ContentWrapper>
        {/** Ở đây check field = city_id thì sẽ có opt [Toàn quốc] vì api filter-config không trả về is_all = true */}
        {item.field == Constant.filters.field.city && !valueInput && (
          <>
            <ImageWrapper onClick={handleClickAll}>
              <Content className={recordFilter[item.field] ? '' : 'active'}>
                Toàn quốc
              </Content>
              <ImageTickBlue
                className={recordFilter[item.field] ? '' : 'active'}
              ></ImageTickBlue>
            </ImageWrapper>

            <LineHR />
          </>
        )}
        {/** Ở đây check field = district_id thì sẽ có opt [Tất cả quận/ huyện] vì api filter-config không trả về is_all = true */}
        {item.field == Constant.filters.field.district && !valueInput && (
          <>
            <ImageWrapper onClick={handleClickAllDistrict}>
              <Content className={recordFilter[item.field] ? '' : 'active'}>
                Tất cả quận/ huyện
              </Content>
              <ImageTickBlue
                className={recordFilter[item.field] ? '' : 'active'}
              ></ImageTickBlue>
            </ImageWrapper>

            <LineHR />
          </>
        )}

        {listSearch.map((child, index) => (
          <Fragment key={child.id}>
            <ImageWrapper onClick={() => handleClick(child)}>
              <Content
                className={
                  recordFilter[item.field] == child.id ? 'active' : null
                }
              >
                {child.name}
              </Content>
              <ImageTickBlue
                className={
                  recordFilter[item.field] == child.id ? 'active' : null
                }
              ></ImageTickBlue>
            </ImageWrapper>

            {index + 1 != listSearch.length && <LineHR />}
          </Fragment>
        ))}
      </ContentWrapper>
    </>
  );

  const modalTitle =
    item.field == Constant.filters.field.city
      ? 'Chọn tỉnh thành'
      : 'Chọn quận/huyện';

  return (
    <Popup
      headerConfig={{
        title: modalTitle,
        hasBack: true,
        onBack: () => setActiveSubModal(false),
        hasClose: false
      }}
      isSubModal
      onClose={() => setActiveSubModal(false)}
      type={isMobile ? PopupType.subModal : PopupType.center}
      height={isMobile ? '100%' : '620px'}
      open
      body={renderContent()}
    />
  );
};
