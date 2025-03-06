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
  appendData,
  sliderRef,
  data = [],
  total,
  limit,
  rows
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const hasMore = data.length < total;
  const [currentPage, setCurrentPage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [index, setIndex] = useState(0);
  const [autoSpeed, setAutoSpeed] = useState(0);
  const slideCount = data.length;

  const totalPages = Math.ceil(slideCount / (slidesToShow * rows));

  const isLastPage = currentPage + 1 === totalPages;
  // Gọi api sau 1s nếu còn data để hiển thị
  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasMore) {
        appendData();
        setAutoPlay(!autoPlay);
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [autoPlay]);

  const next = async () => {
    const nextPage = currentPage + 1;
    setAutoSpeed(0);
    if (nextPage > totalPages && hasMore) {
      await appendData();
      if (isMobile) {
        sliderRef.current.slickNext();
      } else {
        const nextIndex = +index + +slidesToShow;
        sliderRef.current.slickGoTo(nextIndex);
      }
    } else {
      // Khi slide đến trang cuối cùng sẽ slide lại trang đầu tiên
      if (isLastPage) {
        sliderRef.current.slickGoTo(0);
      } else {
        sliderRef.current.slickNext();
      }
    }
  };

  const previous = () => {
    setAutoSpeed(0);
    if (currentPage !== 0) {
      sliderRef.current.slickPrev();
    }
  };

  const slideSettings = {
    dots: false,
    infinite: true,
    speed: autoSpeed,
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
      setIndex(next);
      // Lấy trang hiện tại
      const newPage = Math.ceil(next / slidesToShow);
      setCurrentPage(newPage);
    },
    afterChange: () => {
      setAutoSpeed(1000);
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
