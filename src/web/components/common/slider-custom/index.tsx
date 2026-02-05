import { ArrowLeft, ArrowRight, SliderContainer } from './style';
import Slider, { Settings } from 'react-slick';
import { useAppContext } from '@/context';
import React from 'react';

interface SliderCustomProps<T> {
  children: React.ReactNode;
  slidesToShow: number;
  slidesToShowMobile: number;
  sliderRef: React.RefObject<Slider>;
  data: T[];
  total?: number;
  limit?: number;
  rows: number;
  index: number;
  setIndex: (index: number) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

const SliderCustom = <T,>({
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
}: SliderCustomProps<T>) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const slideCount = data.length;

  const totalPages = Math.ceil(slideCount / (slidesToShow * rows));

  const isLastPage = currentPage + 1 === totalPages;

  const next = () => {
    sliderRef.current?.slickNext();
  };

  const previous = () => {
    sliderRef.current?.slickPrev();
  };

  const slideSettings: Settings = {
    dots: true,
    infinite: true,
    speed: 500,
    initialSlide: 0,
    slidesToShow,
    slidesToScroll: slidesToShow,
    rows: 2,
    slidesPerRow: 1,
    lazyLoad: 'ondemand',
    autoplay: true,
    autoplaySpeed: 10000,
    swipe: false,
    waitForAnimate: true,
    arrows: false,

    beforeChange: (_current: number, nextIndex: number) => {
      setIndex(nextIndex);

      let newPage = 0;
      if (isMobile) {
        newPage = Math.ceil(nextIndex / slidesToShowMobile);
      } else {
        newPage = Math.ceil(nextIndex / slidesToShow);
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
          rows: 3,
          slidesPerRow: 1
        }
      },
      {
        breakpoint: 990,
        settings: {
          swipe: true,
          slidesToShow: slidesToShowMobile,
          slidesToScroll: slidesToShowMobile,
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
