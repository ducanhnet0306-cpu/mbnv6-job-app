import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const TopbarIcon = styled.span`
  height: 40px;
  width: 40px;
  border-radius: 40px;
  padding: 8px;
  background-color: #ecedef;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

export const MenuWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: flex-end;
  padding: 0;
  margin: 0;
  height: 40px;

  > button {
    flex: none;
    width: fit-content;
  }

  ${device.down.lg`
    display: none;
    flex: 0;
  `};

  .btn-switch {
    width: 160px;
    height: 40px;

    span {
      font-size: 15px;
      font-weight: 700;
      line-height: 22.5px;
    }
  }
`;
