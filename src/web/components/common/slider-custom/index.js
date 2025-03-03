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
  loading,
  setIndex
}) => {
  const hasMore = data.length < total;
  const [currentPage, setCurrentPage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const slideCount = data.length;

  const totalPages = Math.ceil(slideCount / (slidesToShow * rows));

  const isLastPage = currentPage + 1 === totalPages;
  // Biến theo dõi trạng thái API đang chạy
  let isLoadingAPI = false;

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

  const next = () => {
    // Nếu  API đang chạy, không làm gì cả
    if (isLoadingAPI) return;

    if (hasMore) {
      // Việc làm này tránh cho vỡ layout khi api chưa gọi xong nhưng đã slide
      try {
        // Đánh dấu API đang chạy
        isLoadingAPI = true;
        // add thêm data
        appendData(true);
      } catch (error) {
        console.error('Error loading more data:', error);
      } finally {
        // Đảm bảo reset trạng thái API, dù có lỗi hay không
        isLoadingAPI = false;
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
    swipe: false,
    centerPadding: '0px',
    arrows: false,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    // beforeChange: (current, next) => {
    //   setIndex(next);
    //   // Lấy trang hiện tại
    //   const newPage = Math.ceil(next / slidesToShow);
    //   setCurrentPage(newPage);
    // },
    afterChange: (current, next) => {
      setIndex(current);
      // Lấy trang hiện tại
      const newPage = Math.ceil(current / slidesToShow);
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
        <ArrowRight onClick={!loading ? next : () => {}} />
      </PaginationWrapper>
    </SliderContainer>
  );
};

export default SliderCustom;
