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
  sliderRef,
  data = [],
  total,
  limit,
  rows
}) => {
  const [currentPage, setCurrentPage] = useState(0);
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
    speed: 1000,
    initialSlide: 0,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToShow,
    rows: 2,
    slidesPerRow: 1,
    lazyLoad: false,
    autoplay: true,
    autoplaySpeed: 10000,
    swipe: false,
    waitForAnimate: true,
    arrows: false,
    beforeChange: (current, next) => {
      // Lấy trang hiện tại
      const newPage = Math.ceil(next / slidesToShow);
      setCurrentPage(newPage);
    },
    responsive: [
      {
        breakpoint: 1226,
        settings: {
          swipe: false,
          slidesToShow: slidesToShow,
          slidesToScroll: slidesToShow,
          rows: 3,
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

      <ArrowLeft onClick={previous} />
      <ArrowRight onClick={next} />
    </SliderContainer>
  );
};

export default SliderCustom;
