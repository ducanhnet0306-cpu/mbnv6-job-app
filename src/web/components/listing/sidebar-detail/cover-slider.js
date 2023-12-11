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
  arrows: false
};

const ImageItem = styled.img`
  margin-right: 16px;
  border: solid 1px #ecedef;
  border-radius: 8px;
  width: 240px !important;
  height: 135px;
  object-fit: cover;
`;

export const ImageSlider = ({ images }) => (
  <Slider {...slideSettings}>
    {images.map(item => (
      <ImageItem key={item.id} alt="" src={item.thumb_url} />
    ))}
  </Slider>
);
