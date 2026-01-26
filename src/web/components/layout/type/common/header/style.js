import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { displayMobile, displayPC } from '@/components/common/display';

const headerMobileMainDisplay = `
  ${device.down.lg`
    padding-bottom: 0;
    border-bottom: none;
  `}
`;
const headerDesktopSticky = `
  ${device.up.md`
    position: sticky;
    top: 0px;
    z-index: 1001;
  `}
`;

export const HeaderWrapper = styled.header`
  background: var(--state-white);
  border-bottom: 1px solid var(--cement-lighter);

  ${props => (props.config.desktop.header.sticky ? headerDesktopSticky : null)}
  ${props =>
    !props.config.mobile.header.main ? headerMobileMainDisplay : null}
`;

export const HeaderMain = styled.div`
  display: none;
  position: relative;
  ${props => (props.config.desktop.header.main ? displayPC : null)}
  ${props => (props.config.mobile.header.main ? displayMobile : null)}
`;
