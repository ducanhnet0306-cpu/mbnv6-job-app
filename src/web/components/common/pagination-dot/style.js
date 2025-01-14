import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

const borderBgDot = 'rgba(161, 214, 231, 1)';
const disableBorder = 'rgba(218, 220, 223, 1)';

export const SpecialContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: max-content;
  width: 100%;
  background-color: #ffffff;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  padding-bottom: 24px;

  ${device.down.md`
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  `}
`;

export const WrapperDot = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: max-content;
  gap: 16px;
  .content {
    display: flex;
    justify-items: center;
    flex-direction: row;
    width: max-content;
    gap: 12px;
    font-size: 14px;
    line-height: 21px;
  }
`;

export const ArrowButton = styled.button.attrs({ type: 'button' })`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #dbeeff;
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

const IconLeft = props => `${Resources.icon.staticUrl}/icons/32/arrow-left.svg`;
const IconLeftDisabled = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-left-disabled.svg`;

export const ArrowLeft = styled(ArrowButton)`
  background: url(${props =>
      props.disabled ? IconLeftDisabled(props) : IconLeft(props)})
    center no-repeat;
`;

const IconRight = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-right.svg`;
const IconRightDisabled = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-right-disabled.svg`;

export const ArrowLRight = styled(ArrowButton)`
  background: url(${props =>
      props.disabled ? IconRightDisabled(props) : IconRight(props)})
    center no-repeat;
`;
