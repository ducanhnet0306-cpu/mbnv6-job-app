import { useOnClickOutside } from '@/hooks/use-click-outside';
import { device } from '@/styles/break-points';
import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const SelectDataWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #fff;
  position: absolute;
  top: 36px;
  left: 0;
  width: 100%;
  box-shadow: 0px 1px 8px 0px #00000014;
  border-radius: 8px;
  z-index: 5;
`;

const SelectItem = styled.div`
  padding: 8px 12px;
  border-bottom: 1px solid #ecedef;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;

  &.active {
    color: #084ab9;
  }

  ${device.up.lg`
    transition: all 0.2s ease-in;

    &:hover {
      background-color: #dcf4fd;

      &:last-child {
        border-bottom-left-radius: 8px;
        border-bottom-right-radius: 8px;
      }

      &:first-child {
        border-top-right-radius: 8px;
        border-top-left-radius: 8px;
      }
    }
  `}
`;

export const SelectData = ({
  data,
  params,
  setParams,
  selected,
  setSelected,
  setOpenPopup,
  openPopup,
  pagination,
  setPagination
}) => {
  const RV = 128;
  const VIP1 = 4;
  const VIP2 = 2;
  const VIP3 = 1;

  const ref = useRef();

  useOnClickOutside(ref, () => {
    if (openPopup) {
      setOpenPopup(false);
    }
  });

  const onChooseService = item => {
    if (item.id === RV) {
      setParams({
        ...params,
        service_ids: [RV, VIP1, VIP2, VIP3],
        service_id: 0,
        page: 1,
        offset: 0
      });
    } else {
      setParams({
        ...params,
        service_id: item.id,
        service_ids: [],
        page: 1,
        offset: 0
      });
    }

    setPagination({ ...pagination, page: 1 });
    setSelected(item);
    setOpenPopup(false);
  };

  return (
    <SelectDataWrapper ref={ref}>
      {data &&
        data.map(item => (
          <>
            <SelectItem
              key={item.id}
              className={selected.id === item.id && 'active'}
              onClick={() => onChooseService(item)}
            >
              {item.name}

              {selected.id === item.id && (
                <img src="/icons/tick-blue.svg" alt="" width={16} height={16} />
              )}
            </SelectItem>
          </>
        ))}
    </SelectDataWrapper>
  );
};
