import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  PageWrapper,
  PaginationWrapper,
  SliderContainer
} from './style';
import Slider from 'react-slick';
import { useAppContext } from '@/context';

const SliderCustom = ({
  children,
  slidesToShow,
  slidesToShowMobile,
  sliderRef,
  data = [],
  total,
  limit,
  rows,
  index,
  setIndex,
  currentPage,
  setCurrentPage
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const slideCount = data.length;

  const totalPages = Math.ceil(slideCount / (slidesToShow * rows));

  const isLastPage = currentPage + 1 === totalPages;

  const next = async () => {
    sliderRef.current.slickNext();
  };

  const previous = () => {
    sliderRef.current.slickPrev();
  };

  const slideSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    initialSlide: 0,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToShow,
    rows: rows,
    slidesPerRow: 1,
    lazyLoad: false,
    autoplay: true,
    autoplaySpeed: 10000,
    swipe: false,
    waitForAnimate: true,
    arrows: false,
    beforeChange: (current, next) => {
      setIndex(next);
      // Lấy trang hiện tại
      let newPage = 0;
      if (isMobile) {
        newPage = Math.ceil(next / slidesToShowMobile);
      } else {
        newPage = Math.ceil(next / slidesToShow);
      }

      setCurrentPage(newPage);
    },
    responsive: [
      {
        breakpoint: 1226,
        settings: {
          swipe: false,
          slidesToShow: slidesToShowMobile,
          slidesToScroll: slidesToShowMobile,
          rows: rows,
          slidesPerRow: 1
        }
      }
    ]
  };

  return (
    <SliderContainer>
      <Slider ref={sliderRef} {...slideSettings}>
        {children}
      </Slider>

      {index !== 0 && !isMobile && (
        <ArrowLeft onClick={previous} disabled={index === 0} />
      )}

      {!isLastPage && !isMobile && (
        <ArrowRight onClick={next} disabled={isLastPage} />
      )}
    </SliderContainer>
  );
};

export default SliderCustom;
