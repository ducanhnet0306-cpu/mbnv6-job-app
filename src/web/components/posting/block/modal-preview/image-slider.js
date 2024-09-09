import Slider from 'react-slick';
import styled from 'styled-components';

const slideSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 2,
  slidesToScroll: 2,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  swipe: true,
  arrows: true,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
};

const ImageItem = styled.img`
  margin-right: 16px;
  border: solid 1px #ecedef;
  border-radius: 8px;
  width: 240px !important;
  height: 135px;
  object-fit: cover;
`;

const SlideWrapper = styled.div`
  .slick-slider {
    .slick-arrow {
      background-color: #fff;
      opacity: 1;
    }

    .slick-prev {
      left: 8px;
    }

    .slick-next {
      right: 8px;
    }
  }
`;

export const ImageSlider = ({ images }) => (
  <SlideWrapper>
    <Slider {...slideSettings}>
      {images.map(item => (
        <ImageItem key={item.id} alt="" src={item.thumb_url} />
      ))}
    </Slider>
  </SlideWrapper>
);
