import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  PageWrapper,
  PaginationWrapper,
  SliderContainer
} from './style';
import Slider from 'react-slick';
import useWindowSize from '@/hooks/use-window-size';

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
  const [autoPlay, setAutoPlay] = useState(false);
  const { width } = useWindowSize();
  const slideCount = data.length;

  const totalPages = Math.ceil(slideCount / (slidesToShow * rows));

  const isLastPage = currentPage + 1 === totalPages;

  // Gọi api sau 7s nếu còn data để hiển thị
  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasMore) {
        appendData();
        setAutoPlay(!autoPlay);
      }
    }, 7000);

    return () => {
      clearTimeout(timer);
    };
  }, [autoPlay]);

  const next = async () => {
    if (!loading) {
      const newPage = currentPage + 1;
      if (newPage >= totalPages && hasMore) {
        await appendData();
        if (width <= 1225) {
          setTimeout(() => {
            sliderRef.current.slickGoTo(index + slidesToShow);
          }, 0);
        } else {
          setTimeout(() => {
            sliderRef.current.slickGoTo(index + slidesToShow);
          }, 0);
        }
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
    autoplaySpeed: 10000,
    variableWidth: true,
    swipe: false,
    arrows: false,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    beforeChange: (current, next) => {
      setIndex(next);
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
          slidesPerRow: 1,
          dots: false,
          autoplay: true,
          autoplaySpeed: 10000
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
