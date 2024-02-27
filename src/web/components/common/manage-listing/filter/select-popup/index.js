import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

export const SelectPopupWrapper = styled.div`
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

const SelectPopup = ({ data, title, minWidth }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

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
      <SelectPopupWrapper
        minWidth={minWidth}
        onClick={() => setOpenPopup(true)}
      >
        <span>{selected.name}</span>
        <img src="/icons/chevron-down.svg" alt="" />
      </SelectPopupWrapper>

      <Popup
        open={openPopup}
        scrollBody
        onClose={() => setOpenPopup(false)}
        type={isMobile ? PopupType.mobileFull : PopupType.center}
        closeWhenClickOutside={true}
        height={isMobile ? '100%' : '572px'}
        headerConfig={{ title: title }}
        body={<></>}
      />
    </>
  );
};

export default SelectPopup;
