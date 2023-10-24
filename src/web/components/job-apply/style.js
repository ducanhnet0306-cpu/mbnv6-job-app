import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const ModalHeader = styled.div`
  display: flex;
  padding: 16px;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  p {
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;
    color: #212325;
  }
  ${device.down.lg`
    padding: 10px 15px;
  `}
  border-bottom: 1px solid var(--cement-lighter);

  h6 {
    width: 100%;
    text-align: center;
    font-weight: bold;
  }
`;

export const IconWrapper = styled.button`
  border: 0;
  cursor: pointer;
  ${props =>
    props.smaller ? 'width: 28px; height: 28px;' : 'width: 40px; height: 40px;'}
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  span {
    pointer-events: none;
    font-size: 15px;
    &.icon-arrow-left {
      font-size: 22px;
      ${device.down.lg`
        font-size: 20px;
      `}
    }
    &.icon-close {
      font-size: 22px;
      ${device.down.lg`
        font-size: 20px;
      `}
    }
  }
  ${props => (props.isReadOnly ? 'pointer-events: none; opacity: 0.15;' : '')}
`;

export const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;
