import { Resources } from '@/resources';
import styled, { css } from 'styled-components';
const checkColor = 'rgba(8, 74, 185, 1)';
export const WrapperInput = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
`;

export const WrapperOption = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 60px;
  width: 100%;
  box-shadow: 0px 1px 8px 0px #00000014;
  height: ${props => (props.height ? 'height' : '246px')};
  z-index: 100;
  background-color: var(--state-white);
`;

export const ItemOption = styled.div`
  width: 100%;
  height: 40px !important;
  padding: 16px;
  border-bottom: 1px solid var(--cement-light);
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  &:last-of-type {
    border-bottom: none;
  }
  cursor: pointer;
  ${props =>
    props?.disable &&
    css`
      cursor: text;
    `}
`;

export const ContentList = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  > label {
    cursor: pointer;
  }
`;

const IconCheck = multiple =>
  `${Resources.icon.staticUrl}/icons/${
    multiple ? 'warning-report-checked' : 'tick-blue'
  }.svg`;

export const CheckBox = styled.input`
  background-color: var(--state-white);
  appearance: none;
  outline: none !important;
  border-radius: 4px;
  cursor: pointer;

  ${props =>
    props?.multiple &&
    css`
      border: 1px solid var(--cement-light);
    `}

  &:hover {
    border-color: ${checkColor};
  }

  &:checked {
    background: url(${props => IconCheck(props.multiple)}) center no-repeat;
    ${props =>
      props?.multiple &&
      css`
        background-color: ${checkColor};
        border-color: ${checkColor};
      `}
  }
  &:disabled {
    ${props =>
      props?.multiple &&
      css`
        border-color: var(--cement-light);
        background-color: var(--cement-lighter) !important;
        cursor: not-allowed;
      `}
  }
  width: 20px;
  height: 20px;
`;
