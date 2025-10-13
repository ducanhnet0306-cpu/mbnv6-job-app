import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const SlideWrapper = styled.div`
  max-height: 284px;
  ${device.down.md`
    max-height: 184px;
  `}
  .slick-list {
    overflow: hidden;
  }
  .slick-track {
    display: flex;
  }

  .slick-arrow {
    display: none !important;
  }

  ${device.down.lg`
    .slick-list {
      border-radius: 0;
    }
  `}
`;

export const BannerItem = styled.div`
  width: 1136px !important;
  height: 284px;

  ${device.down.md`
    width: 100vw !important;
    height: 184px;
  `}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;

    ${device.down.md`
      object-fit: fill;
      border-radius: 0px;
    `};
  }
`;
