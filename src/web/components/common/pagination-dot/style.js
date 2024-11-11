import { Resources } from '@/resources';
import styled, { css } from 'styled-components';

const borderBgDot = 'rgba(161, 214, 231, 1)';
const disableBorder = 'rgba(218, 220, 223, 1)';

export const SpecialContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: max-content;
  width: 100%;
`;

export const WrapperDot = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: max-content;
  gap: 16px;
  .content-dots {
    display: flex;
    justify-items: center;
    flex-direction: row;
    width: max-content;
    gap: 12px;
  }
  ${props =>
    props.disable &&
    css`
      cursor: not-allowed;
    `}
`;

export const ArrowButton = styled.button.attrs({ type: 'button' })`
  width: 24px;
  height: 24px;
  border: 1px solid var(--default);
  border-radius: 50%;
  background-color: #dbeeff;

  ${props =>
    props.disabled &&
    css`
      cursor: not-allowed;
      border-color: ${disableBorder};
    `}
`;

export const ShapeCircleItem = styled.button.attrs({ type: 'button' })`
  width: 16px;
  height: 16px;
  border: 1px solid ${borderBgDot};
  border-radius: 50%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;

  .active {
    position: absolute;
    width: 12px;
    height: 12px;
    padding: 2px;
    border-radius: 50%;
    background-color: ${borderBgDot};
  }

  &:disabled {
    cursor: not-allowed;
    border-color: ${disableBorder};

    .active {
      background-color: ${disableBorder};
    }
  }
`;

const IconLeft = props =>
  `${Resources.icon.staticUrl}/icons/${
    props.disabled ? 'arrow-left-dot-disable' : 'arrow-left-dot'
  }.svg`;

export const ArrowLeft = styled(ArrowButton)`
  background: url(${props => IconLeft(props)}) center no-repeat;
`;

const IconRight = props =>
  `${Resources.icon.staticUrl}/icons/${
    props.disabled ? 'arrow-right-dot-disable' : 'arrow-right-dot'
  }.svg`;

export const ArrowLRight = styled(ArrowButton)`
  background: url(${props => IconRight(props)}) center no-repeat;
`;
