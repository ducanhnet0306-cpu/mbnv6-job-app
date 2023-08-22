import styled from 'styled-components';
import { device } from 'styles/break-points';

export const ItemSearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  h3 {
    color: #5cb3ff;
    font-weight: 600;
    padding: 12px 16px 5px 16px;
  }
`;

export const ItemSearch = styled.span`
  display: block;
  padding: 12px 16px;
  cursor: pointer;
  &:hover {
    background-color: #dbeeff;
    border-radius: 8px;
  }
`;

export const LineHR = styled.div`
  border-bottom: 1px solid #dddde3;
`;

export const SearchContainer = styled.div`
  width: 100%;
  position: absolute;
  top: 56px;
  left: 0;
  background-color: white;
  border-top: none;
  border-radius: 8px;
  border: 1px solid;
  z-index: 50;

  ${device.down.lg`
    top: 40px;
  `}
`;
