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
    // Khi slide đến trang cuối cùng sẽ slide lại trang đầu tiên
    if (isLastPage) {
      sliderRef.current.slickGoTo(0);
    } else {
      sliderRef.current.slickNext();
    }
  };

  const previous = () => {
    if (currentPage !== 0) {
      sliderRef.current.slickPrev();
    }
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
          arrows: false,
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

      <PaginationWrapper>
        <ArrowLeft onClick={previous} disabled={currentPage === 0} />
        <PageWrapper>
          <span>{currentPage + 1}</span>
          <span>/</span>
          <span>{Math.ceil(total / limit)}</span>
          <span>Trang</span>
        </PageWrapper>
        <ArrowRight onClick={next} />
      </PaginationWrapper>
    </SliderContainer>
  );
};

export default SliderCustom;
