import Slider from 'react-slick';
import { ImageItemWrapper, SliderWrapper } from './style';
import { useEffect, useState } from 'react';
import ZoomBox from './zoom-box';
import { bodyOverflow } from '@/utils/common';

const slideSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 3,
  slidesToScroll: 3,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  swipe: true,
  arrows: true,
  useTransform: true,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false
      }
    }
  ]
};

const ImageSlide = ({ items }) => {
  const [isZoomImg, setIsZoomImg] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    bodyOverflow(isZoomImg);

    return () => bodyOverflow(false);
  }, [isZoomImg]);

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
      <Slider {...slideSettings}>
        {items?.map((item, index) => (
          <ImageItemWrapper key={item.id} onClick={() => handleClickImg(index)}>
            <img src={item.thumb_url} alt="image" />
          </ImageItemWrapper>
        ))}
      </Slider>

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
