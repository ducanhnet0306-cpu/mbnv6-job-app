import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  PageWrapper,
  PaginationWrapper,
  SliderContainer
} from './style';
import Slider from 'react-slick';
import { set } from 'date-fns';

const SliderCustom = ({
  children,
  slidesToShow,
  appendData,
  sliderRef,
  data,
  index,
  setIndex,
  total,
  limit,
  rows,
  loading
}) => {
  const hasMore = data.length < total;
  const [currentPage, setCurrentPage] = useState(0);
  const slideCount = data.length;

  const totalPages = Math.ceil(slideCount / (slidesToShow * rows));

  const isLastPage = currentPage + 1 === totalPages;

  const next = async () => {
    const newPage = currentPage + 1;
    if (!loading) {
      if (newPage >= totalPages && hasMore) {
        await appendData();
      } else {
        // Khi slide đến trang cuối cùng sẽ slide lại trang đầu tiên
        if (isLastPage) {
          sliderRef.current.slickGoTo(0);
        } else {
          sliderRef.current.slickNext();
        }
      }
    }
  };

  const previous = () => {
    if (index !== 0) {
      sliderRef.current.slickPrev();
      setCurrentPage(prev => prev - 1);
    }
  };

  const slideSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    initialSlide: 0,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToShow,
    rows: 2,
    slidesPerRow: 1,
    lazyLoad: false,
    autoplay: true,
    autoplaySpeed: 2000,
    variableWidth: true,
    swipe: false,
    arrows: false,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    beforeChange: (current, next) => {
      setIndex(next);
      const newPage = Math.ceil(next / slidesToShow);
      setCurrentPage(newPage);
      console.log('newPage', newPage);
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
          slidesPerRow: 1,
          dots: false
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
