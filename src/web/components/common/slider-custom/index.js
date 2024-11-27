import React from 'react';
import { ArrowLeft, ArrowLRight, SliderContainer } from './style';
import Slider from 'react-slick';

const SliderCustom = ({
  children,
  slidesToShow,
  slidesToScroll,
  slidesToShowMobile,
  slidesToScrollMobile,
  appendData,
  sliderRef,
  data,
  index,
  setIndex,
  total
}) => {
  const hasMore = data.length < total;
  const next = () => {
    const slideCount = data.length;

    if (index + slidesToShow >= slideCount && hasMore) {
      appendData();
    } else {
      // Khi slide đến trang cuối cùng sẽ slide lại trang đầu tiên
      if (index + slidesToShow >= slideCount && !hasMore) {
        sliderRef.current.slickGoTo(0);
      } else {
        sliderRef.current.slickNext();
      }
    }
  };

  const previous = () => {
    if (index !== 0) {
      sliderRef.current.slickPrev();
    }
  };

  const slideSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    initialSlide: 0,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToScroll,
    lazyLoad: false,
    autoplay: false,
    variableWidth: true,
    swipe: false,
    arrows: false,
    beforeChange: (current, next) => {
      setIndex(next);
    },
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          arrows: false,
          swipe: true,
          slidesToShow: slidesToShowMobile,
          slidesToScroll: slidesToScrollMobile,
          dots: false,
          beforeChange: (current, next) => {
            setIndex(next);

            if (next >= data.length - slidesToScrollMobile) {
              appendData();
            }
          }
        }
      }
    ]
  };

  return (
    <SliderContainer>
      {total > slidesToShow && (
        <ArrowLeft
          disable={index === 0}
          onClick={previous}
          className="pc-only"
        />
      )}
      <Slider ref={sliderRef} {...slideSettings}>
        {children}
      </Slider>
      {total > slidesToShow && (
        <ArrowLRight onClick={next} className="pc-only" />
      )}
    </SliderContainer>
  );
};

export default SliderCustom;
