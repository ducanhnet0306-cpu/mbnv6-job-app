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
import ZoomBox from './zoom-box';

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
  const [isZoomImg, setIsZoomImg] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const handleClickImg = index => {
    setPhotoIndex(index);
    setIsZoomImg(true);
  };

  const onMoveNext = () => {
    if (items.length > 1) {
      setPhotoIndex((photoIndex + 1) % items.length);
    }
  };

  const onMovePrev = () => {
    if (items.length > 1) {
      setPhotoIndex((photoIndex + items.length - 1) % items.length);
    }
  };

  return (
    <SliderWrapper>
      <Slider
        {...slideSettings}
        beforeChange={(current, next) => setCurrentSlide(next + 1)}
      >
        {items?.map((item, index) => (
          <ImageItemWrapper key={item.id} onClick={() => handleClickImg(index)}>
            <img src={item.url} alt="image" />
          </ImageItemWrapper>
        ))}
      </Slider>

      <ImageReaction>
        <ShareButton onClick={onShare} />
        <LikeButton onClick={onLike} liked={liked} />
      </ImageReaction>

      <ImageCount>{`${currentSlide}/${items.length}`}</ImageCount>

      {isZoomImg && (
        <ZoomBox
          mainSrc={items[photoIndex].url}
          nextSrc={
            items.length > 1
              ? items[(photoIndex + 1) % items.length].url
              : undefined
          }
          prevSrc={
            items.length > 1
              ? items[(photoIndex + items.length - 1) % items.length].url
              : undefined
          }
          onCloseRequest={() => setIsZoomImg(false)}
          onMoveNextRequest={onMoveNext}
          onMovePrevRequest={onMovePrev}
        />
      )}
    </SliderWrapper>
  );
};

export default ImageSlide;
