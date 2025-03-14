import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const SliderContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  border-radius: 16px;
  height: unset;

  .slick-list {
    margin: 0;
  }

  .slick-track {
    display: flex !important;

    &::before,
    &::after {
      display: none;
    }
  }

  .slick-slide {
    display: flex !important;
    flex-direction: column;
    gap: 16px;
    box-sizing: border-box;
    padding: 0 8px 8px;

    ${device.down.md`
      padding: 0 16px;
    `}
  }
`;

const IconLeft = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-left-white-bg.svg`;
const IconLeftDisabled = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-left-white-bg-disabled.svg`;

const IconRight = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-right-white-bg.svg`;
const IconRightDisabled = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-right-white-bg-disabled.svg`;

export const ArrowButton = styled.button.attrs({ type: 'button' })`
  width: 36px;
  height: 36px;
  border-radius: 50%;
`;

export const ArrowLeft = styled(ArrowButton)`
  position: absolute;
  top: 42%;
  left: -16px;
  background: url(${props => IconLeft(props)}) center no-repeat;

  ${props =>
    props.disabled &&
    css`
      background: url(${props => IconLeftDisabled(props)}) center no-repeat;
    `}

  ${device.down.md`
    left: 4px;
  `}
`;

export const ArrowRight = styled(ArrowButton)`
  position: absolute;
  top: 42%;
  right: -16px;
  background: url(${props => IconRight(props)}) center no-repeat;

  ${props =>
    props.disabled &&
    css`
      background: url(${props => IconRightDisabled(props)}) center no-repeat;
    `}

  ${device.down.md`
    right: 4px;
  `}
`;
