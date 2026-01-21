import styled from 'styled-components';
import { device } from '@/styles/break-points';

export const BlockItemWrapper = styled.div`
  width: 100%;
  border-radius: 8px;
  ${device.down.lg`
   border-radius:0px;
   box-shadow: none;
  `}
`;

export const BlockItemLabelSpecial = styled.div`
  display: inline-block;
  width: 100%;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 24px;

  span {
    color: #c8152b;
  }
`;

export const BlockItemContentWrapperSpecial = styled.div`
  width: 100%;
  border-radius: 8px;
  background: var(--state-white);
  display: flex;
  flex-wrap: wrap;
  padding: 24px 32px 16px 32px;
  ${device.down.lg`
   padding: 32px 12px 6px 12px;
   border-radius: 0px;
    `}
`;

export const LoadingItem = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  .block-spinner {
    ${device.up.lg`
position: relative;
    top: -151px;
    `}
  }
`;
