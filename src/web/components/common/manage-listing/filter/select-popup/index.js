import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { SelectData } from './style';

export const SelectPopupWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  min-width: ${props => props.minWidth}px;
  height: 32px;
  padding: 5.5px 12px;
  border-radius: 8px;
  border: 1px solid #ecedef;
  cursor: pointer;

  span {
    font-size: 14px;
    line-height: 21px;

    &::after {
      position: absolute;
      content: '';
      inset: 0;
    }
  }

  input {
    margin-bottom: 0px;
    outline: none;
    color: var(--cement-darkest);
    font-weight: normal;

    ${device.down.md`
        min-width: 120px;
        width: 120px;
    `}
  }
`;

const SelectPopup = ({
  data,
  title,
  minWidth,
  params,
  setParams,
  pagination,
  setPagination
}) => {
  const [selected, setSelected] = useState([]);
  const [openPopup, setOpenPopup] = useState(false);

  //------------------Effects------------------
  useEffect(() => {
    if (data) {
      setSelected(data[0]);
    }
  }, [data]);

  return (
    <>
      <SelectPopupWrapper minWidth={minWidth}>
        <span onClick={() => setOpenPopup(true)}>{selected.name}</span>
        <img src="/icons/chevron-down.svg" alt="" />

        {openPopup && (
          <SelectData
            data={data}
            setParams={setParams}
            params={params}
            selected={selected}
            setSelected={setSelected}
            setOpenPopup={setOpenPopup}
            openPopup={openPopup}
            pagination={pagination}
            setPagination={setPagination}
          />
        )}
      </SelectPopupWrapper>
    </>
  );
};

export default SelectPopup;
