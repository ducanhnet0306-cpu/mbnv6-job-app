import { Resources } from 'resources';
import styled from 'styled-components';
import { device } from 'styles/break-points';

export const BlockItemWrapper = styled.div`
  width: 100%;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.08);

  border-radius: 8px;
  ${device.down.lg`
   border-radius:0px;
  `}
`;
export const BlockItemLabel = styled.div`
  display: inline-block;
  width: 100%;
  background: ${props =>
    props.blockFinish ? '#078959' : 'var(--rug-lightest)'};
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  display: flex;
  justify-content: space-between;
  label {
    color: ${props =>
      props.blockFinish ? 'var(--state-white)' : 'var(--rug-default)'};
    font-weight: 700;
    font-size: 16px;
  }
  span {
    font-size: 20px;
    ${props => (props.blockFinish ? 'filter: brightness(0) invert(1);' : '')}
  }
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
  padding-bottom: 24px;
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
   padding: 32px 16px;
    `}
`;
