import styled from 'styled-components';
import { device } from '@/styles/break-points';

export const ItemSearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  h3 {
    color: #0c7699;
    font-weight: 700;
    font-size: 14px;
    padding: 12px 16px 5px 16px;
  }
`;

export const ItemSearch = styled.span`
  display: block;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 400;
  line-height: 22.5px;
  cursor: pointer;
  &:hover {
    background-color: ${props => (props.isListing ? '#dbeeff' : '#F4F7F9')};
    border-radius: 8px;
  }

  ${device.down.md`
    font-size: 14px;
    line-height: 21px;
  `}
`;

export const LineHR = styled.div`
  border-bottom: 1px solid #ecedef;
`;

export const SearchContainer = styled.div`
  width: 100%;
  position: absolute;
  top: ${props => (props.isListing ? '50px' : '20px')};
  left: 0;
  background-color: white;
  border-top: none;
  border-radius: 8px;
  box-shadow: 0px 1px 4px 0px #00000033;
  z-index: 50;
  text-align: start;
  ${device.down.lg`
    top: 45px;
  `}

  ${props =>
    !props.isListing &&
    `
    ${device.down.lg`
    top: 7px;
  `}
  `}
`;

export const TitleSearch = styled.div`
  position: relative;
  padding: 8px 16px;
  width: 100%;
  color: var(--default);
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;

  span {
    font-weight: 700;
    cursor: pointer;
  }
`;
