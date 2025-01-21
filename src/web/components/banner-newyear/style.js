import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const BannerNewYearContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 30px;
  cursor: pointer;
  transition: all 0.25s;
  opacity: ${props => (props.isShow ? 1 : 0)};
  pointer-events: ${props => (props.isShow ? 'all' : 'none')};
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
