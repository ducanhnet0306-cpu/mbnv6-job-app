import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

export const SliderContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  border-radius: 16px;
  height: unset;
  padding: 0 12px 32px 12px;
  ${device.down.lg`
     padding: 0 12px 28px 12px;
  `}
  .slick-slider {
    position: relative;
    display: block;
    box-sizing: border-box;
    user-select: none;
    touch-action: pan-y;
    -webkit-tap-highlight-color: transparent;
  }

  .slick-list {
    position: relative;
    display: block;
    overflow: hidden;
    margin: 0;
    padding: 0;
    margin: 0;
  }

  .slick-track {
    display: flex !important;
    position: relative;
    top: 0;
    left: 0;

    &::before,
    &::after {
      display: none;
    }
  }

  .slick-slide {
    /* width: calc(100% / 3) !important; */
    display: flex !important;
    flex-direction: column;
    gap: 24px;
    row-gap: 24px;
    box-sizing: border-box;
    padding: 0 12px 6px;
    ${device.down.lg`
      min-width: calc(100vw - 50px);
    `}
    ${device.down.md`
      padding: 0 4px;
      gap: 16px;
    `}
    .slick-slide > div {
      padding: 0 8px;
    }
  }

  .slick-slide.slick-loading img {
    display: none;
  }

  .slick-slide.dragging img {
    pointer-events: none;
  }
  .slick-loading .slick-slide {
    visibility: hidden;
  }

  .slick-vertical .slick-slide {
    display: block;
    height: auto;
    border: 1px solid transparent;
  }
  .slick-initialized .slick-slide {
    display: block;
  }

  /* Custom Dots */
  .slick-dots {
    bottom: -16px !important;
    display: flex !important;
    justify-content: center;
    align-items: center;
    list-style: none;
    padding: 0;
    margin: 0;
    gap: 8px;
    position: relative;
  }

  .slick-dots li {
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
  }

  .slick-dots li button {
    width: 6px;
    height: 6px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background-color: #b1b3b5;
    font-size: 0;
    cursor: pointer;
    transition: all 0.3s ease;
    outline: none;
  }

  .slick-dots li button::before {
    content: '' !important;
  }

  .slick-dots li.slick-active button {
    background-color: #084ab9;
    width: 24px;
    height: 8px;
    border-radius: 6px;
  }

  .slick-dots li button:hover {
    background-color: #084ab9;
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

const ArrowButton = styled.button.attrs({ type: 'button' })`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  ${device.down.md`
    width: 24px;
     height: 24px;
  `}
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
