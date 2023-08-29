import Slider from 'react-slick';
import {
  ImageReaction,
  ImageItemWrapper,
  LikeButton,
  ShareButton,
  SliderWrapper,
  ImageCount
} from './style';
import { useState } from 'react';

const slideSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 1,
  slidesToScroll: 1,
  lazyLoad: false,
  autoplay: false,
  variableWidth: false,
  swipe: false,
  arrows: true,
  useTransform: true,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        swipe: false
      }
    }
  ]
};

const ImageSlide = ({ items, onLike, onShare, liked }) => {
  const [currentSlide, setCurrentSlide] = useState(1);

  return (
    <SliderWrapper>
      <Slider
        {...slideSettings}
        beforeChange={(current, next) => setCurrentSlide(next + 1)}
      >
        {items?.map(item => (
          <ImageItemWrapper key={item.id}>
            <img src={item.url} alt="image" />
          </ImageItemWrapper>
        ))}
      </Slider>

      <ImageReaction>
        <ShareButton onClick={onShare} />
        <LikeButton onClick={onLike} liked={liked} />
      </ImageReaction>

      <ImageCount>{`${currentSlide}/${items.length}`}</ImageCount>
    </SliderWrapper>
  );
};

export default ImageSlide;
