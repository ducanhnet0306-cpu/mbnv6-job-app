import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const BannerWrapper = styled.div``;

export const SlideWrapper = styled.div`
  max-height: 296px;
  ${device.down.md`
    max-height: 184px;
  `}

  .slick-list {
    ${device.up.md`
    border-radius: 16px;
  `}
    overflow: hidden;
  }

  .slick-track {
    height: 100%;
    display: flex;
  }

  .slick-arrow {
    display: none !important;
  }

  :hover {
    .slick-arrow {
      display: block !important;
    }
  }

  ${device.down.lg`
    .slick-list {
      border-radius: 0;
    }
  `}
`;

export const BannerItem = styled.div`
  width: 1184px !important;
  height: 296px;

  ${device.down.md`
   width: 100vw !important;
    height: 184px;
  `}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 16px;

    ${device.down.md`
      object-fit: fill;
      border-radius: 0px;
    `};
  }
`;
