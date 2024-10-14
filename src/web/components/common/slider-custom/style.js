import { Resources } from '@/resources';
import styled, { css } from 'styled-components';

const borderBgDot = 'rgba(161, 214, 231, 1)';
const disableBorder = 'rgba(218, 220, 223, 1)';

export const SliderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;
  border-radius: 16px;
  height: unset;

  .slick-list {
    margin: 0;
  }

  .slick-track {
    display: flex;
    gap: 16px;

    &::before,
    &::after {
      display: none;
    }
  }

  .slick-dots {
    height: fit-content;
    bottom: -46px;
    gap: 16px;
    align-items: center;

    li {
      margin: 0;
    }
  }

  .custom-dot-class li div {
    width: 100%;
    height: 100%;
    position: relative;
  }
  .dot-image,
  .dot-image-active {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    transition: opacity 0.3s ease;
  }

  .dot-image-active {
    opacity: 0;
  }
  .custom-dot-class li.slick-active .dot-image {
    opacity: 0;
  }
  .custom-dot-class li.slick-active .dot-image-active {
    opacity: 1;
  }
`;

const ShapeCircle = styled.div`
  width: 24px;
  height: 24px;
  border: 1px solid rgba(8, 74, 185, 1);
  border-radius: 50%;
  cursor: pointer;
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
