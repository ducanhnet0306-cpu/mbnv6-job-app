import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  PageWrapper,
  PaginationWrapper,
  SliderContainer
} from './style';
import Slider from 'react-slick';

const SliderCustom = ({
  children,
  slidesToShow,
  slidesToShowMobile,
  appendData,
  sliderRef,
  data,
  index,
  setIndex,
  total,
  limit,
  rows,
  page,
  setPage
}) => {
  const [autoPlay, setAutoPlay] = useState(true);
  const hasMore = data.length < total;

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     next();
  //     setAutoPlay(!autoPlay);
  //   }, 5000);

  //   return () => clearTimeout(timer);
  // }, [autoPlay]);

  const next = () => {
    const slideCount = data.length;

    if (index + slidesToShow * rows >= slideCount && hasMore) {
      appendData();
    } else {
      // Khi slide đến trang cuối cùng sẽ slide lại trang đầu tiên
      if (
        index + slidesToShow * rows >= Math.floor(slideCount / 2) &&
        !hasMore
      ) {
        sliderRef.current.slickGoTo(0);
        setPage(0);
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
    slidesToScroll: slidesToShow,
    rows: 2,
    slidesPerRow: 1,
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
        breakpoint: 1226,
        settings: {
          arrows: false,
          swipe: true,
          slidesToShow: slidesToShowMobile,
          slidesToScroll: slidesToShowMobile,
          rows: 3,
          slidesPerRow: 1,
          dots: false,
          afterChange: current => {
            setIndex(current);

            //Vì mobile chỉ hiển thị 3 items nên phải lấy length / số row để ra được số items hiển thị trong màn hình để so sánh
            if (current + slidesToShowMobile * rows >= data.length / 2) {
              appendData();
            }
          }
        }
      }
    ]
  };

  return (
    <SliderContainer>
      <Slider ref={sliderRef} {...slideSettings}>
        {children}
      </Slider>

      <PaginationWrapper>
        <ArrowLeft onClick={previous} disabled={index === 0} />
        <PageWrapper>
          <span>{page + 1}</span>
          <span>/</span>
          <span>{Math.floor(total / limit)}</span>
          <span>Trang</span>
        </PageWrapper>
        <ArrowRight onClick={next} />
      </PaginationWrapper>
    </SliderContainer>
  );
};

export default SliderCustom;
