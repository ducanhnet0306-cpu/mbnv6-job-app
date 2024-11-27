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
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    beforeChange: (current, next) => {
      setIndex(next);
    },
    responsive: [
      {
        breakpoint: 990,
        settings: {
          arrows: false,
          swipe: true,
          slidesToShow: slidesToShowMobile,
          slidesToScroll: slidesToScrollMobile,
          dots: false,
          afterChange: current => {
            setIndex(current);

            if (current + slidesToShowMobile >= data.length) {
              appendData();
            }
          }
        }
      },
      {
        breakpoint: 1226,
        settings: {
          arrows: false,
          swipe: true,
          slidesToShow: slidesToShowMobile,
          slidesToScroll: slidesToShowMobile,
          dots: false,
          afterChange: current => {
            setIndex(current);

            if (current + slidesToShowMobile >= data.length) {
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
        <ArrowLeft disable={index === 0} onClick={previous} />
      )}
      <Slider ref={sliderRef} {...slideSettings}>
        {children}
      </Slider>
      {total > slidesToShow && <ArrowLRight onClick={next} />}
    </SliderContainer>
  );
};

export default SliderCustom;
