import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const PageContainer = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  margin: 0 24px 0 0;
  position: relative;

  ${device.down.lg`
    padding: 0;
    margin: 0;
    margin: 0 8px;
    box-shadow: 0px 2px 10px 0px #00000033;
    padding: 8px;
  `}
`;

export const BackgroundLinear = styled.div`
  position: absolute;
  height: 76px;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 1;
  background: ${props => props.color};
  border-top-right-radius: 8px;
  border-top-left-radius: 8px;

  ${device.down.md`
    height: 72px;
  `}
`;
