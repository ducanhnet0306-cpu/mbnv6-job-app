import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

export const BannerWrapper = styled.div``;

export const SlideWrapper = styled.div`
  height: 250px;
  .slick-list {
    border-radius: 16px;
    overflow: hidden;
  }

  ${device.down.lg`
    .slick-list {
      border-radius: 0;
    }
  `}
`;

export const BannerItem = styled.div`
  height: 250px;
  width: 1336px !important;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;

    ${device.down.md`
      object-fit: fill;
    `}
  }

  ${device.down.md`
    width: 100vw !important;
  `}
`;
