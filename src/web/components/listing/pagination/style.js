import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PaginationWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

export const PaginationItem = styled.button.attrs({ type: 'button' })`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: solid 1px #dadcdf;
  border-radius: 8px;
  background-color: #fff;
  color: #000000;

  font-weight: 400;
  font-size: 14px;
  line-height: 21px;

  &.dot {
    cursor: unset;
    color: #b1b3b5;
  }

  &:not(.dot, :disabled) {
    ${device.up.lg`
      &:hover {
        border-color: #3F7DE4;
        color: #3F7DE4;
        background-color: #EDF8FC;
      }
    `}

    &.active {
      border-color: #043c9a;
      background-color: #edf8fc;
      color: #043c9a;
      cursor: unset;
    }
  }

  &:disabled {
    color: #b1b3b5;
    border-color: #dadcdf;
    background-color: #ffffff;
    cursor: not-allowed;
  }
`;
