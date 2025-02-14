import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';

const disableBorder = 'rgba(218, 220, 223, 1)';

export const SliderContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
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

    &::before,
    &::after {
      display: none;
    }
  }

  .slick-slide {
    display: flex !important;
    flex-direction: column;
    gap: 16px;
    margin-right: 24px;

    ${device.down.md`
      margin-right: 0;
    `}
  }

  /* Reset margin cho item cuối của mỗi row (cứ 3 items) */
  .slick-slide:nth-child(3n) {
    margin-right: 0;
  }
`;

const IconLeft = props => `${Resources.icon.staticUrl}/icons/32/arrow-left.svg`;
const IconLeftDisabled = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-left-disabled.svg`;

const IconRight = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-right.svg`;
const IconRightDisabled = props =>
  `${Resources.icon.staticUrl}/icons/32/arrow-right-disabled.svg`;

export const ArrowButton = styled.button.attrs({ type: 'button' })`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #dbeeff;
`;

export const ArrowLeft = styled(ArrowButton)`
  background: url(${props =>
      props.disabled ? IconLeftDisabled(props) : IconLeft(props)})
    center no-repeat;
`;

export const ArrowRight = styled(ArrowButton)`
  background: url(${props =>
      props.disabled ? IconRightDisabled(props) : IconRight(props)})
    center no-repeat;
`;

export const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
`;

export const PageWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
