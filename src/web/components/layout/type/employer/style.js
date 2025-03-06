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
  margin-top: 4px;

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
  margin: 4px auto 24px auto;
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


   ${props => {
    if (props.config.desktop.isListing && props.config.mobile.header.main) {
      return `${device.down.lg`
               padding-top: 57px;
             `}
         ${
           props?.authorized &&
           device.up.lg`
              width: calc(100% - 236px - 4px);
              `
         }
    `;
    }
    return ``;
  }}
`;

export const LoadingWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: calc(100vh - 75px);
  width: 100%;

  ${device.down.lg`
    max-width: 100vw;
    height: calc(100vh - 57px);
    img {
       height: 20px;
       width: 120px;
     }
  `}

  .content {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 12px;
    height: 88px;
    height: auto;
  }
`;
