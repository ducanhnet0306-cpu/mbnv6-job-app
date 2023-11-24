import { size } from '@/styles/break-points';
import styled, { css } from 'styled-components';

const mobileCss = css`
  margin-bottom: 74px;
`;
export const LayoutWrapper = styled.div`
  @media (max-width: ${size.lg}px) {
    ${props =>
      props.config.mobile.header.mobile && !props.config.mobile.footer
        ? mobileCss
        : null}
  }
`;
