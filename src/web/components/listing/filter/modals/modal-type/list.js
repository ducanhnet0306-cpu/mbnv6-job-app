import { Fragment, useEffect, useState } from 'react';
import styled from 'styled-components';
import { CheckboxItem } from './slider';
import { removeAccents } from '@/utils/common';
import { Constant } from '@/resources';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { LineHR } from '@/components/common';
import { device } from '@/styles/break-points';

export const InputWrapper = styled.div`
  padding: 0px 16px;
  margin: 16px 16px 0 16px;
  display: flex;
  align-items: center;
  gap: 4px;
  outline: none;
  padding-right: 40px;
  background-color: #f7f7f7;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  transition: all 0.1s;
  height: 40px;
`;

export const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') center center no-repeat;
  width: 24px;
  height: 24px;
  cursor: pointer;
`;

export const ContentWrapper = styled.div`
  display: flex;
  margin-top: 16px;
  flex-direction: column;
  overflow: auto;
  margin-right: 10px;
  padding-right: 10px;
  list-style: none;
`;

export const Content = styled.div`
  font-size: 14px;
  line-height: 21px;
  font-weight: 400;

  &.active {
    color: #084ab9;
  }
`;

export const ImageWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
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

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [valueInput, setValueInput] = useState();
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

  const handleClick = child => {
    let recordFilterTemp = { ...recordFilter };
    recordFilterTemp[item.field] = child.id;
    setRecordFilter(recordFilterTemp);

    setActiveSubModal(false);
  };

  const handleClickAll = () => {
    let recordTemp = { ...recordFilter };
    if (item.dependents) {
      item.dependents.forEach(id => {
        let field = filters.filters[id].field;
        delete recordTemp[field];
      });
    }
    delete recordTemp[item.field];
    setRecordFilter(recordTemp);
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
      {dataSearch.length > 10 && (
        <InputWrapper>
          <ButtonSearch />
          <Input placeholder={`Tìm ${item.label}`} onChange={search} />
        </InputWrapper>
      )}

      <ContentWrapper isHeight={dataSearch.length > 10 ? true : false}>
        {item.is_all && !valueInput && (
          <>
            <ImageWrapper onClick={handleClickAll}>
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
          <Fragment key={child.id}>
            {dataSearch.length > 10 ? (
              <>
                <ImageWrapper onClick={() => handleClick(child, index)}>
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

                {index + 1 != listSearch.length && <LineHR />}
              </>
            ) : (
              <CheckboxWrapper>
                <CheckboxItem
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
          </Fragment>
        ))}
      </ContentWrapper>
    </>
  );

  return (
    <>
      <Popup
        headerConfig={{
          title: item.label,
          hasBack: true,
          onBack: closeModal,
          hasClose: false
        }}
        isSubModal
        onClose={closeModal}
        type={isMobile ? PopupType.subModal : PopupType.center}
        height={isMobile ? '100%' : '620px'}
        open
        body={renderContent()}
      />
    </>
  );
};

export const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 35px;
  background-color: #f7f7f7;
  font-size: 14px;
  color: #777777;
  font-weight: normal;
  ${device.down.lg`
     font-size: 16px;
  `}
`;
