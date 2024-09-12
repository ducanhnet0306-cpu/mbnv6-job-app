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

export const ShapeCircle = styled.div`
  width: 24px;
  height: 24px;
  border: 1px solid rgba(8, 74, 185, 1);
  border-radius: 50%;
  cursor: pointer;
`;

export const ShapeCircleItem = styled.div`
  width: 16px;
  height: 16px;
  border: 1px solid ${borderBgDot};
  border-radius: 50%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  .active {
    position: absolute;
    width: 12px;
    height: 12px;
    padding: 2px;
    border-radius: 50%;
    background-color: ${borderBgDot};
  }
  ${props =>
    props.disable &&
    css`
      cursor: not-allowed;
    `}
`;

const IconLeft = props =>
  `${Resources.icon.staticUrl}/icons/${
    props.disable ? 'arrow-left-dot-disable' : 'arrow-left-dot'
  }.svg`;

export const ArrowLeft = styled(ShapeCircle)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url(${props => IconLeft(props)});
  background-position: center;
  background-repeat: no-repeat;
  ${props =>
    props.disable &&
    css`
      cursor: not-allowed;
      border: 1px solid ${disableBorder};
    `}
`;

const IconRight = props =>
  `${Resources.icon.staticUrl}/icons/${
    props.disable ? 'arrow-right-dot-disable' : 'arrow-right-dot'
  }.svg`;

export const ArrowLRight = styled(ShapeCircle)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url(${props => IconRight(props)});
  background-position: center;
  background-repeat: no-repeat;
  ${props =>
    props.disable &&
    css`
      cursor: not-allowed;
      border: 1px solid ${disableBorder};
    `}
`;
