import { Resources } from 'resources';
import styled from 'styled-components';
import { device } from 'styles/break-points';

export const BlockItemWrapper = styled.div`
  width: 100%;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  ${device.down.lg`
   border-radius:0px;
   box-shadow: none;
  `}
`;

const contentDataExpanded = `
  height: auto;
  opacity: 1;
  padding: 24px 20px 24px 24px;
  ${device.down.lg`
    padding: 24px 8px 24px 12px;
  `}
`;
const contentDataNoExpanded = `
  height: 0;
  opacity: 0;
  pointer-events: none;
`;

export const IconWrapper = styled.button`
  background: url(${Resources.icon.staticUrl}/images/icon/24/close/lineal.svg)
    center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
  ${props => (props.isDisable ? 'opacity: 0.15;' : '')}
`;

export const ArrowBack = styled.button`
  background: url(${Resources.icon.arrowLeft}) center center no-repeat;
  border: 0;
  cursor: pointer;
  width: 24px;
  height: 24px;
`;

export const ErrorNote = styled.div`
  border: 1px solid #c8152b;
  border-radius: 8px;
  padding: 12px 16px;
  margin: 0 auto;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  width: 100%;
  text-overflow: ellipsis;
  ${device.down.lg`
    margin-right: 4px;
    padding: 13px 11px;
  `}
  span {
    font-weight: 400;
    font-size: 14px;
    color: #c8152b;
    ${device.down.lg`
      font-size: 12px;
    `}
  }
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
  padding: 24px 32px;
  ${device.down.lg`
   padding: 32px 12px;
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
