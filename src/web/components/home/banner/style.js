import { device } from '@/styles/break-points';
import styled from 'styled-components';

export const SlideWrapper = styled.div`
  max-height: 324px;
  ${device.down.md`
    max-height: 148px;
  `}
  padding-bottom: 32px;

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

  /* Custom Dots */
  .slick-dots {
    position: absolute;
    bottom: 16px;
    left: 0;
    right: 0;
    display: flex !important;
    justify-content: center;
    align-items: center;
    list-style: none;
    padding: 0;
    margin: 0;
    gap: 8px;
  }

  .slick-dots li {
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
  }

  .slick-dots li button {
    width: 6px;
    height: 6px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background-color: #b1b3b5;
    font-size: 0;
    cursor: pointer;
    transition: all 0.3s ease;
    outline: none;
  }

  .slick-dots li button::before {
    content: '' !important;
  }

  .slick-dots li.slick-active button {
    background-color: #084ab9;
    width: 24px;
    height: 8px;
    border-radius: 6px;
  }

  .slick-dots li button:hover {
    background-color: #084ab9;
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
    `};
  }
`;
