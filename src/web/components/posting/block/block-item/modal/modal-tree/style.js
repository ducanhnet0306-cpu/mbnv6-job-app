import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Constant, Resources } from 'resources';
import { device } from 'styles/break-points';
import { IconWrapper, ArrowBack } from 'components/post/block/block-item/style';
import Image from 'next/image';

export const StepOptionsWrapper = styled.div`
  width: 572px;
  background-color: var(--state-white);
  border-radius: 8px;
  padding: 0px 20px;
  margin-top: 20px;
  ${device.down.lg`
    width: 100%;
    padding: 0px;
    margin-top: 0px;
    border-top: 1px solid var(--cement-lighter);
    border-radius: 0px;
  `}
`;

const IconArrow = styled.div`
  cursor: pointer;
  width: 16px;
  height: 16px;
  border: none;
  outline: none;
  background-color: transparent;
  background: url(${Resources.icon
      .staticUrl}/images/icon/16/arrow/right/lineal.svg)
    no-repeat center;
  opacity: 0.8;
`;

const IconCheck = styled(IconArrow)`
  background: url(${Resources.icon
      .staticUrl}/images/icon/16/check/lineal-default.svg)
    no-repeat center;
`;

// Options
const StepItemOption = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 20px 9px 0;
  cursor: pointer;
  border-bottom: 1px solid var(--cement-lighter);
  &.active {
    font-weight: 700;
  }
`;

const ItemOptionImg = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  p {
    margin-left: 10px;
  }
`;

export const StepOneWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  a {
    padding-top: 16px;
    color: var(--rug-light);
  }
  ${device.down.lg`
    a {
      position: absolute;
      bottom: 16px;
      font-size: 14px;
    }
  `}
`;

const ModalWrapper = styled.div`
  position: relative;
  min-height: 400px;
  height: 560px;
  ${device.down.lg`
    height: auto;
  `}
`;

const ModalContentWrapper = styled.div`
  height: auto;
  ${device.up.lg`
    height: 500px;
  `}
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px 16px 16px;
  h3 {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
  }
`;

export const ModalList = props => {
  const {
    start,
    userInfo,
    user,
    setRecord,
    record,
    pos,
    setPos,
    setActive,
    getConfigByFlowID,
    setConfig,
    checkCLoseModal,
    setFiles,
    setUploadFor
  } = props;

  const [currentList, setCurrentList] = useState([]);

  useEffect(() => {
    let index = record.property_type
      ? record.subcategory_id
      : record.subcategory_id
      ? record.category_id
      : 0;
    setPos(record.property_type ? 3 : record.subcategory_id ? 2 : 1);
    setCurrentList(start.categories[index].childs);
  }, []);

  useEffect(() => {
    if (!record[Constant.posting.anonymous]) {
      let recordTemp = { ...record };
      if (user !== null && user.full_name !== undefined) {
        recordTemp[Constant.posting.name] = user.full_name ?? user.phone;
      }
      if (userInfo !== null && userInfo.default_phone != undefined) {
        if (record.phone === undefined || record.phone === '') {
          recordTemp[Constant.posting.phone] = userInfo.default_phone ?? '';
        }
      }
      setRecord(recordTemp);
    }
  }, [user, userInfo]);

  const moveBack = () => {
    let index = pos == 3 ? record.category_id : 0;
    setCurrentList(start.categories[index].childs);
    setPos(pos - 1);
  };

  const moveNext = item => {
    let recordTemp = { ...record };
    recordTemp[item.field] = item.id;
    if (item.childs) {
      if (item.id != record[item.field]) {
        if (item.field == Constant.default_category_list[0]) {
          delete recordTemp[Constant.default_category_list[1]];
        }
        delete recordTemp[Constant.default_category_list[2]];
        setConfig({});
      }
      setCurrentList(item.childs);
      setPos(pos + 1);
      setRecord(recordTemp);
    } else {
      setUploadFor(false);
      setFiles([]);
      getConfigByFlowID(item.flow_id, { [item.field]: item.id });
      setActive(false);
    }
  };

  const listItem = currentList.map(id => {
    const item = start.categories[id];
    return (
      <StepItemOption
        key={id}
        onClick={() => moveNext(item)}
        className={record[item.field] == item.id ? 'active' : ''}
      >
        <ItemOptionImg>
          {item.icon_url ? (
            <Image src={item.icon_url} alt="" width={40} height={40} />
          ) : null}
          <p>{item.name}</p>
        </ItemOptionImg>
        {record[item.field] == item.id ? <IconCheck /> : <IconArrow />}
      </StepItemOption>
    );
  });

  if (!start.categories) return null;
  return (
    <ModalWrapper>
      <ModalHeader>
        {pos > 1 ? <ArrowBack onClick={moveBack} type="button" /> : <div></div>}
        <h3>Danh mục đăng tin</h3>
        <IconWrapper onClick={checkCLoseModal} />
      </ModalHeader>
      <ModalContentWrapper className="mb-scroll-y">
        {listItem}
      </ModalContentWrapper>
    </ModalWrapper>
  );
};
