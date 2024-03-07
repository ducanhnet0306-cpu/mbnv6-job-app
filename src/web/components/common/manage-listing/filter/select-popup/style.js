import { useOnClickOutside } from '@/hooks/use-click-outside';
import { device } from '@/styles/break-points';
import { useEffect, useRef } from 'react';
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
  setSelected,
  setOpenPopup,
  openPopup,
  pagination,
  setPagination
}) => {
  const ref = useRef();

  useOnClickOutside(ref, () => {
    if (openPopup) {
      setOpenPopup(false);
    }
  });

  const onChooseService = item => {
    setParams({ ...params, service_id: item.id, page: 1, offset: 0 });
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
              className={params.service_id === item.id && 'active'}
              onClick={() => onChooseService(item)}
            >
              {item.name}

              {params.service_id === item.id && (
                <img src="/icons/tick-blue.svg" alt="" width={16} height={16} />
              )}
            </SelectItem>
          </>
        ))}
    </SelectDataWrapper>
  );
};
