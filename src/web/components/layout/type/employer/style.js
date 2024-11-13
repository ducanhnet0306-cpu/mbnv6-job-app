import { device, size } from '@/styles/break-points';
import styled, { css } from 'styled-components';

const mobileCss = css`
  margin-bottom: 74px;
`;
export const LayoutWrapper = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: ${size.lg}px) {
    ${props =>
      props.config.mobile.header.mobile && !props.config.mobile.footer
        ? mobileCss
        : null}
  }
`;

export const SidebarWrapper = styled.div`
  background-color: #ffffff;
  padding: 16px 0;
  width: 232px;
  flex: none;
  margin-top: 24px;

  ${device.down.lg`
    display: none;
  `}
`;

export const LayoutContent = styled.div`
  width: 100%;
  display: flex;
  gap: 4px;

  ${device.down.lg`
    flex-direction: column;
    gap: 0;
  `}
`;

export const MainContent = styled.div`
  margin: 24px auto;
  max-width: var(--employer-container-width);
  width: 100%;

  ${props =>
    props.config.desktop.fullWidth &&
    css`
      max-width: 100%;
      width: 100%;
      margin: 0;
    `}

  ${device.down.lg`
    margin: 0;
    max-width: 100vw;
  `}
`;
