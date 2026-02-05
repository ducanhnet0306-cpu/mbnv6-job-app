import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const BannerWrapper = styled.div``;

export const SlideWrapper = styled.div`
  max-height: 324px;
  ${device.down.md`
    max-height: 148px;
  `}

  .slick-list {
    border-radius: 16px;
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
`;

export const BannerItem = styled.div`
  width: 720px !important;
  height: 324px;

  ${device.down.md`
   width: 100vw !important;
    height: 148px;
  `}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 16px;
    aspect-ratio: 20/9;
    ${device.down.md`
      object-fit: fill;
      border-radius: 0px;
    `};
  }
`;
