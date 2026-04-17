import styled from 'styled-components';
import { device } from '@/styles/break-points';

export const MenuMobileWrapper = styled.div`
  ${device.down.lg`
    display: block;
    width: 100%;
    position: fixed;
    bottom: 0;
    left: 0;
    background-color: var(--state-white);
    z-index: 200;
  `}

  ${device.up.lg`
    display: none;
  `}
`;
