import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Constant, Resources } from 'resources';
import { device } from 'styles/break-points';
import { removeAccents } from 'utils/common';
import { ModalLoader } from 'components/common';
import { toast } from 'react-toastify';

import { locationServices } from '@/services';
import ModalConfirmStreet from '../modal-confirm-street';

const TitleWrapper = styled.div`
  color: var(--rug-darkest);
  display: flex;
  width: 100%;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--cement-lighter);
  a {
    cursor: pointer;
    color: var(--default);
  }
`;

const IconWrapper = styled.button`
  background: url(${Resources.icon.staticUrl}/images/icon/24/close/lineal.svg)
    center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

const ContentItem = styled.div`
  width: 100%;
  padding: 10px 0;
  position: relative;
  cursor: pointer;
  padding-right: 30px;
  border-bottom: 1px solid var(--cement-lighter);
  p {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
  &:before {
    width: 20px;
    height: 20px;
    position: absolute;
    top: 13px;
    right: 12px;
    transform: scale(0.7);
  }
  &.active {
    &:before {
      content url('${Resources.icon.staticUrl}/images/icon/16/check/linear.svg');
      transform: scale(1);
    }
  }
`;

const ContentItemAddMore = styled.li`
  width: 100%;
  padding: 10px 0;
  position: relative;
  cursor: pointer;
  padding-right: 16px;
  border-bottom: 1px solid var(--cement-lighter);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const ContentWrapper = styled.div`
  max-height: 75vh;
  width: 100%;
  ${device.up.lg`
    height: 472px;
  `}
`;
const ContentWrapperStreet = styled(ContentWrapper)`
  position: relative;
`;

const EmptyWrapper = styled.div`
  text-align: center;
`;

/* Input Search */
export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  padding: 24px 16px;
`;
export const Input = styled.input.attrs(props => ({
  type: 'text',
  placeholder: props.placeholder
}))`
  width: 100%;
  height: 40px;
  outline: none;
  padding-left: 50px;
  background-color: #f7f7f7;
  border: 1px solid var(--cement-light);
  border-radius: 8px;
  font-size: 14px;
  color: var(--cement-dark);
  font-weight: normal;
  transition: all 0.1s;
  padding-right: 30px;
  line-height: 21px;
`;
export const ButtonSearch = styled.button`
  background: url('/icons/search-icon.svg') no-repeat;
  width: 30px;
  height: 30px;
  position: absolute;
  top: 29px;
  left: 28px;
  cursor: pointer;
`;

const BtnAdd = styled.button`
  font-size: 14px;
  background: none;
  border: none;
  color: var(--default);
  display: flex;
  align-items: center;
  img {
    margin-left: 5px;
  }
`;

const ModalWrapper = styled.div`
  position: relative;
  min-height: calc(100% - 50px);
  padding: 0px 0px 16px 16px;
`;

const TitleStreet = styled.p`
  color: #000;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
  margin-top: 24px;
`;

const AddStreetWrapper = styled.div`
  width: 100%;
  padding: 16px;
  box-shadow: 0px -2px 8px rgba(182, 182, 182, 0.18);
  position: ${props => (props.fixedBottom ? 'absolute' : 'unset')};
  bottom: ${props => (props.fixedBottom ? '0' : 'unset')};
  background-color: var(--state-white);
  span {
    font-size: 15px;
  }
  ${device.down.md`
    padding: 8px;
    position: unset;
    bottom: unset;
  `}
`;

const AddStreetContent = styled.div`
  p {
    font-size: 15px;
    font-weight: 400;
    color: #000000;
    word-break: break-word;
    &:first-child {
      font-weight: 700;
      margin-bottom: 4px;
    }
    &:last-child {
      font-size: 13px;
      color: #bf1d28;
      ${device.down.md`
        font-size: 12px;
      `}
    }
  }
`;

const ButtonAddWrapper = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: #ecf6fe;
  border-radius: 8px;
  cursor: pointer;
  color: #0671ca;
  font-size: 15px;
  font-weight: 700;
  line-height: 22px;
  margin: 16px auto;
  width: 343px;
  height: 40px;
  padding: 8px 16px;
  ${device.down.md`
    width: 100%;
    padding: 8px;
  `}
`;

export const ModalContent = props => {
  const {
    options,
    setActive,
    record,
    setRecord,
    item,
    setValue,
    config,
    modalLoading,
    setModalLoading,
    clearErrors,
    dataListAPI,
    setDataListAPI
  } = props;
  const wardField = Constant.filters.field.ward;
  const streetField = Constant.filters.field.street;
  const dataType = 'int[]';
  const [listFind, setListFind] = useState([]);
  const [streetName, setStreetName] = useState('');
  const [openModalConfirmStreet, setOpenModalConfirmStreet] = useState(false);
  useEffect(() => {
    setListFind(options);
  }, [options]);

  const onSelect = value => {
    let temp = { ...record };
    if (item.data_type == dataType) {
      temp[item.name] = [value.id];
    } else {
      temp[item.name] = value.id;
    }

    if (item.dependents) {
      item.dependents.forEach(id => {
        for (let key in temp) {
          if (key == config.items[id].name) {
            setValue(key, '');
            delete temp[key];
          }
        }
      });
    } else if (item.name == Constant.filters.field.project) {
      temp[wardField] = value[wardField];
      temp[streetField] = value[streetField];
      setValue(wardField, value[wardField]);
      setValue(streetField, value[streetField]);
      clearErrors(wardField);
      clearErrors(streetField);
    }

    if (item.data_type == dataType) {
      setValue(item.name, [value.id]);
    } else {
      setValue(item.name, value.id);
    }
    setRecord(temp);
    clearErrors(item.name);
    setActive(false);
  };

  const search = e => {
    setStreetName(e.target.value);
    const keyword = removeAccents(e.target.value);
    let findingList = options.filter(element => {
      const name = removeAccents(element.name);
      return name.includes(keyword);
    });
    setListFind(findingList);
  };

  const addMoreStreet = async () => {
    let temp = {
      district_id: record[Constant.filters.field.district],
      name: streetName
    };
    let res = await locationServices.addStreet(temp);
    setModalLoading(true);
    if (res.success) {
      let result = res.response;
      /* Record and Form value */
      setActive(false);
      let recordTemp = { ...record };
      recordTemp[item.name] = result.id;
      setRecord(recordTemp);
      setValue(item.name, result.id);
      /* Data api */
      let tempData = { ...dataListAPI };
      tempData[item.ds.code].push({ id: result.id, name: streetName });
      setDataListAPI(tempData);
    } else {
      toast.error(res.error.message);
    }
    setModalLoading(false);
  };

  const startsWithNumber = str => {
    return /^\d/.test(str);
  };

  let idActive = '';
  if (item.data_type == dataType) {
    idActive = record[item.name] ? record[item.name][0] : '';
  } else {
    idActive = record[item.name];
  }
  return (
    <ModalWrapper>
      {modalLoading && <ModalLoader />}
      {options.length == 0 ? (
        <>
          {!modalLoading && (
            <>
              <EmptyWrapper>
                <img
                  src={`${Resources.icon.staticUrl}/images/listing-not-found.png`}
                  alt=""
                />
                <p>Không có bất kỳ {item.label} nào.</p>
              </EmptyWrapper>
              {item.name == Constant.filters.field.street && (
                <>
                  <InputWrapper>
                    <Input
                      placeholder={'Thêm ' + item.label}
                      onChange={search}
                    />
                    <ButtonSearch type="button" />
                  </InputWrapper>
                  <ContentWrapper className="mb-scroll-y">
                    <ContentItemAddMore>
                      <p>{streetName}</p>
                      <BtnAdd type="button" onClick={addMoreStreet}>
                        Thêm mới <img src={Resources.icon.addMore} alt="" />
                      </BtnAdd>
                    </ContentItemAddMore>
                  </ContentWrapper>
                </>
              )}
            </>
          )}
        </>
      ) : (
        <>
          <InputWrapper>
            <Input
              placeholder={'Nhập để tìm ' + item.label}
              onChange={search}
            />
            <ButtonSearch type="button" />
          </InputWrapper>
          {item.name == Constant.filters.field.street && (
            <TitleStreet>
              {listFind.length == 0
                ? 'Không có kết quả'
                : 'Chọn đường bạn cần:'}
            </TitleStreet>
          )}
          <ContentWrapperStreet>
            {listFind.map((value, index) => {
              return (
                <ContentItem
                  key={value.id}
                  onClick={() => onSelect(value)}
                  className={value.id == idActive ? 'active' : ''}
                >
                  <p>{value.name}</p>
                </ContentItem>
              );
            })}
            {item.name == Constant.filters.field.street && (
              <AddStreetWrapper fixedBottom={listFind.length < 7}>
                <AddStreetContent>
                  <p>Mua bán chưa có đường này?</p>
                  <p>
                    {streetName
                      ? streetName
                      : 'Vui lòng nhập tìm kiếm để thêm đường chưa có'}
                  </p>
                  <p>
                    {startsWithNumber(streetName) &&
                      'Tên đường không bắt đầu bằng số. Vui lòng thêm từ “Đường”'}
                  </p>
                </AddStreetContent>
                <ButtonAddWrapper
                  onClick={() =>
                    streetName != '' &&
                    !startsWithNumber(streetName) &&
                    setOpenModalConfirmStreet(true)
                  }
                >
                  Thêm mới đường
                </ButtonAddWrapper>
              </AddStreetWrapper>
            )}
          </ContentWrapperStreet>
        </>
      )}
      <ModalConfirmStreet
        isActive={openModalConfirmStreet}
        setIsActive={setOpenModalConfirmStreet}
        streetName={streetName}
        addMoreStreet={addMoreStreet}
      />
    </ModalWrapper>
  );
};
