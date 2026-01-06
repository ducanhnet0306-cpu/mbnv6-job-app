import { Container } from '@/components/common';
import { device } from '@/styles/break-points';
import dynamic from 'next/dynamic';
import styled from 'styled-components';

export const ListingCatWrapper = styled(Container)`
  width: 100%;
  text-align: center;
  background: var(--state-white);
  border-radius: 8px 8px 2px 2px;

  button.slick-arrow {
    width: 32px;
    height: 32px;

    &.slick-next {
      right: -15px;
    }

    &.slick-prev {
      left: -15px;
    }
  }

  .slick-track {
    display: flex;
    gap: 4px;
    .slick-slide > div {
      height: 100%;
    }
  }

  ${device.up.lg`
    .slick-slide {
      padding: 0;
    }
  `}
  ${device.down.lg`
    border-radius: 0;

    .slick-slide {
      padding: 0px;
    }
  `}

  ${props =>
    props.hasBackground &&
    `
      ${device.down.lg`
        background: rgba(255, 255, 255, 0.5) !important;
        backdrop-filter: blur(2px);
      `}
    `}
`;

export const SlickSliderWrapper = styled.div`
  padding: 16px;
  padding-right: 0;
  ${device.down.lg`
    padding: 8px;
    padding-right: 0;
  `}
`;

export const SliderWrapper = styled.div`
  height: 62px;
  border: 1px solid #ecedef;
  border-radius: 2px;
  background: ${props => props.bgColor};
  padding: 8px 16px;
  width: 100%;
  display: flex !important;
  justify-content: center;
  align-items: center;
  a {
    font-weight: 400;
    font-size: 15px;
    color: #000000;
    max-height: 46px;
    white-space: nowrap;
  }
`;

const SliderMockup = () => {
  return <></>;
};

/* Export Slick Container */
export const SlickSliderWithNoSSR = dynamic(() => import('react-slick'), {
  loading: () => <SliderMockup />,
  ssr: false
});
