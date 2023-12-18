import { displayMobile, displayPC } from 'components/common';
import styled from 'styled-components';
import { device } from 'styles/break-points';

export const SearchWrapper = styled.div`
  display: none;

  ${props => (props.showSearchPC ? displayPC : null)}
  ${props => (props.showSearchMobile ? displayMobile : null)}

  ${device.down.lg`
    width: 100%;
  `}
`;

export const SearchInner = styled.div`
  display: flex;
  height: 40px;

  ${device.down.md`
    height: 32px;
  `}
`;

export const SearchInput = styled.div`
  position: relative;
  display: flex;
  gap: 8px;
  padding: 6px 16px;
  max-width: 360px;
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

  .mobile-search-icon {
    display: none;
  }

  ${device.down.md`
    background-color: var(--default);
    width: 41px;
    padding: 0;
    border: none;

    span {
      display: none;
    }

    .mobile-search-icon {
      display: block
    }
  `}
`;
