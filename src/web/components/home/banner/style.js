import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

export const BannerWrapper = styled.div``;

export const SlideWrapper = styled.div`
  height: 300px;

  .slick-list {
    border-radius: 16px;
    overflow: hidden;
  }

  ${device.down.lg`
    height: 200px;
    .slick-list {
      border-radius: 0;
    }
  `}
`;

export const BannerItem = styled.div`
  height: 300px;
  width: 1136px !important;

  ${device.down.md`
    width: 100vw !important;
    height: 200px;
  `}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;

    ${device.down.md`
      object-fit: fill;
    `}
  }
`;
