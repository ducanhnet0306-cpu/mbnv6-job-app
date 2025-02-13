import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import styled, { css } from 'styled-components';

const disableBorder = 'rgba(218, 220, 223, 1)';

export const SliderContainer = styled.div`
  position: relative;
  display: flex;
  gap: 16px;
  background-color: #fff;
  border-radius: 16px;
  height: unset;

  .slick-list {
    margin: 0;
    padding: 0 -24px;
  }

  .slick-track {
    display: flex !important;
    gap: 9px;

    ${device.down.md`
      gap: 16px;
    `}

    &::before,
    &::after {
      display: none;
    }
  }

  .slick-slide {
    display: flex !important;
    flex-direction: column;
    gap: 16px;
  }
`;

const ShapeCircle = styled.div`
  width: 32px;
  height: 32px;
  cursor: pointer;
`;

const IconLeft = props => `${Resources.icon.staticUrl}/icons/32/arrow-left.svg`;

export const ArrowLeft = styled(ShapeCircle)`
  position: absolute;
  top: 50%;
  left: -44px;
  transform: translate(0, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url(${props => IconLeft(props)});
  background-position: center;
  background-repeat: no-repeat;
  flex: none;
  ${props =>
    props.disable &&
    css`
      cursor: not-allowed;
    `}

  @media (max-width: 1225px) {
    display: none;
  }
`;

const IconRight = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-right.svg`;

export const ArrowLRight = styled(ShapeCircle)`
  position: absolute;
  top: 50%;
  right: -44px;
  transform: translate(0, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url(${props => IconRight(props)});
  background-position: center;
  background-repeat: no-repeat;
  flex: none;
  ${props =>
    props.disable &&
    css`
      cursor: not-allowed;
    `}

  @media (max-width: 1225px) {
    display: none;
  }
`;
