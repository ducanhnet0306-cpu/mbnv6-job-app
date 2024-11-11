import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

export const BannerWrapper = styled.div``;

export const SlideWrapper = styled.div`
  background: #fff;

  .slick-list {
    overflow: hidden;
  }
  .slick-track {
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
  width: 1136px !important;
  min-height: 185px;

  ${device.down.md`
    width: 100vw !important;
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
