import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const WrapperSort = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  position: relative;
  z-index: 16;
`;
export const SortContent = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 400;

  .name {
    font-weight: 700;
    color: #084ab9;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    &:hover {
      cursor: pointer;
    }
  }
`;

export const SortListContent = styled.ul`
  position: absolute;
  z-index: 17;
  box-shadow: 0px 2px 6px 2px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  width: 162px;
  top: 32px;
  background-color: #ffffff;
  cursor: pointer;
  list-style-type: none;
  right: 0px;
  :nth-child(1) {
    border-radius: 8px 8px 0px 0px;
  }
  :nth-child(${props => props.length}) {
    border-radius: 0px 0px 8px 8px;
  }
`;

const colorSelected = `#F4F3F6`;
const colorHover = `#F4F7F9`;

export const SortItem = styled.li`
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 400;
  background-color: #ffffff;
  &[aria-selected='true'] {
    background-color: ${colorSelected};
  }
  &:hover {
    background-color: ${colorHover};
  }
`;

export const ToggleEmailWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  border-radius: 8px;

  ${device.down.lg`
    gap: 4px;
  `}
`;

export const EmailTitleWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  > span {
    color: #000;
    font-size: 15px;
    font-weight: 600;
    line-height: 22px;
  }

  ${device.down.lg`
    > span {
      font-size: 14px;
      line-height: 21px;
    }

    > img {
      width: 24px;
      height: 24px;
    }
  `}
`;
