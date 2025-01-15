import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const BannerNewYearContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 30px;
  cursor: pointer;
  transition: all 0.25s;
  opacity: ${props => (props.isShow ? 1 : 0)};
  z-index: 9999;

  ${device.down.md`
    display: none;
  `}
`;

export const BgBannerNewYear = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 2;

  .close {
    position: absolute;
    right: 16px;
    top: 12px;
    z-index: 5;
  }
`;
