import { device, size } from '@/styles/break-points'
import styled from 'styled-components'

export const BannerWrapper = styled.div`
  display: flex;
  height: 320px;
  background-image: url(${(props) => props.cover});

  @media (max-width: ${size.lg}px) {
    height: 295px;
    background-image: url(${(props) => props.coverMobile});
  }
`

export const SlideWrapper = styled.div`
  height: 250px;

  .slick-list {
    border-radius: 16px;
    overflow: hidden;
  }

  ${device.down.lg`
    .only-pc {
      display: none;
    }
  `}
`

export const BannerItem = styled.div`
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
export const BannerItem = styled.div`
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`
