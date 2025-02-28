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
  appendData,
  sliderRef,
  data,
  total,
  limit,
  rows,
  loading
}) => {
  const hasMore = data.length < total;
  const [currentPage, setCurrentPage] = useState(0);
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  // Sử dụng state để theo dõi trạng thái đang chuyển trang
  const [isTransitioning, setIsTransitioning] = useState(false);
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
    // Nếu đang trong quá trình chuyển slide, không làm gì cả
    if (isTransitioning) return;

    setIsTransitioning(true);
    const newPage = currentPage + 1;

    if (newPage >= totalPages && hasMore) {
      await appendData();
      sliderRef.current.slickGoTo(index + slidesToShow);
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
    if (currentPage !== 0) {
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
    waitForAnimate: true,
    swipe: false,
    arrows: false,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    beforeChange: (current, next) => {
      setIndex(next);
      // Lấy trang hiện tại
      const newPage = Math.ceil(next / slidesToShow);
      setCurrentPage(newPage);
    },
    afterChange: () => {
      // Cho phép chuyển trang lại sau khi hoàn tất animation
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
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
