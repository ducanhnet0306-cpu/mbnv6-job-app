import styled, { css } from 'styled-components';
import { device } from '@/styles/break-points';

export const PaginationWrapper = styled.div`
  > button {
    cursor: pointer;
    color: var(--cement-darkest);
    font-size: 16px;
    border: ${props => !props.isChangeColor && '1px solid var(--cement-light)'};
    border-radius: 8px;
    background-color: ${props =>
      props.isChangeColor ? '#DCF4FD' : 'var(--state-white)'};
    justify-content: space-evenly;
    display: inline-flex;
    align-items: center;
    &[disabled] {
      color: var(--cement-light);
      cursor: default;
      img {
        filter: invert(75%);
        -webkit-filter: invert(75%);
      }
    }
  }
  > button:last-child {
    margin-left: 8px;
    ${device.down.lg`
      margin-left: 6px;
    `};
  }
  ${device.down.lg`
    text-align: center;
  `};
`;
const ButtonPrevNextBase = styled.button`
  width: 121px;
  height: 40px;
  img {
    width: 100%;
    height: 100%;
  }
  ${device.down.lg`
    width: 33px;
    height: 33px;
  `};
`;

export const ButtonPrev = styled(ButtonPrevNextBase)`
  position: relative;
  > div.icon {
    width: 15px;
    position: relative;
    top: 1px;
    ${device.down.lg`
      width: 14px;
    `};
  }
  > div.title {
    ${device.down.lg`
      display: none;
    `};
  }

  ${props =>
    !props.hasArrowTitle &&
    css`
      width: 40px;
      ${device.down.lg`
        width: 33px;
        height: 33px;
      `};

      > div:first-child {
        width: 16px;

        ${device.down.lg`
          width: 14px;
        `};
      }
    `}
`;
export const ButtonNext = styled(ButtonPrevNextBase)`
  position: relative;
  > div.title {
    ${device.down.lg`
      display: none;
    `};
  }
  > div.icon {
    width: 15px;
    position: relative;
    top: 2px;
    ${device.down.lg`
      width: 14px;
    `};
  }

  ${props =>
    !props.hasArrowTitle &&
    css`
      width: 40px;
      ${device.down.lg`
        width: 33px;
        height: 33px;
      `};

      > div.icon {
        width: 16px;

        ${device.down.lg`
          width: 14px;
        `};
      }
    `}
`;
export const ButtonIndex = styled.button`
  width: 40px;
  height: 40px;
  margin-left: 8px;

  ${device.down.lg`
    margin-left: 6px;
    width: 35px;
    height: 35px;
  `};

  ${device.down.sm`
    width: 33px;
    height: 33px;
  `};

  ${props =>
    props.isActive
      ? `
    background: ${
      props.isChangeColor ? '#084AB9' : 'var(--blue-lightest)'
    } !important;
    color: ${props.isChangeColor ? '#ffffff' : 'var(--default)'}   !important;
    border-color: var(--default) !important;
    `
      : null}
`;
