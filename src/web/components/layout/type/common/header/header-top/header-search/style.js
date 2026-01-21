import { displayMobile, displayPC } from '@/components/common';
import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';

export const SearchWrapper = styled.div`
  display: none;
  width: 100%;

  ${props => (props.$showSearchPC ? displayPC : null)}
  ${props => (props.$showSearchMobile ? displayMobile : null)}

  ${device.down.lg`
    width: 100%;
  `}
`;

export const SearchInner = styled.div`
  display: flex;
  height: 40px;
  width: 100%;

  ${props =>
    props?.$iconSearch &&
    css`
      ${device.down.lg`
        display: none;
    `}
    `}
`;

export const SearchInput = styled.div`
  position: relative;
  display: flex;
  gap: 8px;
  padding: 6px 16px;
  width: 100%;
  border: solid 1px #ecedef;
  border-radius: 4px 0px 0px 4px;

  input {
    height: 100%;
    width: 100%;
    color: #000000;
    font-size: 16px;
    font-weight: 400;
    line-height: 22px;

    &::placeholder {
      color: #b1b3b5;
    }

    ${device.down.md`
      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
    `}
  }

  ${device.down.md`
    padding: 3px 6px;
    border-radius: 8px;

    .search-icon {
      display: none;
    }
  `}
`;

export const SearchButton = styled.button`
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border: solid 1px #ecedef;
  border-left: none;
  border-radius: 0px 4px 4px 0px;
  color: var(--default);
  background-color: #fff;

  font-size: 15px;
  font-weight: 700;
  line-height: 23px;
  letter-spacing: 0em;

  &:hover {
    color: #fff;
    background-color: #084ab9;
  }

  ${device.down.md`
    display: none;
  `}
`;

export const SearIcon = styled.div`
  display: flex;
  justify-content: flex-end;
  > span {
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: flex-end;
    justify-content: center;
    border-radius: 16px;
    background: #ecedef;
    padding: 6px;
  }

  ${device.up.md`
    display: none;
  `}
`;
