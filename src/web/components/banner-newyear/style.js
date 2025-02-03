import { device } from '@/styles/break-points';
import styled, { keyframes } from 'styled-components';

const slideIn = keyframes`
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
`;

export const BannerNewYearContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 30px;
  cursor: pointer;
  pointer-events: ${props => (props.isShow ? 'all' : 'none')};
  animation: ${slideIn} 0.5s ease-out forwards;
  z-index: 9998;

  .close {
    position: absolute;
    right: 16px;
    top: 12px;
    z-index: 5;
  }

  ${device.down.md`
    display: none;
  `}
`;

export const BgBannerNewYear = styled.a`
  position: relative;
  z-index: 2;
`;
