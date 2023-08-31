import { device } from '@/styles/break-points';
import { styled } from 'styled-components';

export const BannerWrapper = styled.div`
  ${device.down.lg`
    display: none;
  `}
`;

export const SlideWrapper = styled.div`
  height: 250px;
  .slick-list {
    border-radius: 16px;
    overflow: hidden;
  }
`;

export const BannerItem = styled.div`
  height: 250px;
  width: 990px !important;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
