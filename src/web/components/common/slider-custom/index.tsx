import { ArrowLeft, ArrowRight, SliderContainer } from './style';
import Slider, { Settings } from 'react-slick';
import { useAppContext } from '@/context';
import React from 'react';
import Image from 'next/image';

interface SliderArrowProps {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  direction: 'left' | 'right';
}

function SliderArrow({ onClick, direction }: SliderArrowProps) {
  const isLeft = direction === 'left';

  return (
    <button
      onClick={onClick}
      className={`
        absolute top-1/2 -translate-y-1/2 z-10
        h-[60px] w-[30px] bg-[#fff] shadow-md
        hidden lg:flex items-center justify-center transition
        ${isLeft ? 'left-0 rounded-r-full' : 'right-0 rounded-l-full'}
      `}
    >
      <Image
        src="/icons/20/arrow-black-left.svg"
        alt="arrow"
        width={20}
        height={20}
        className={isLeft ? 'mr-2' : 'rotate-180 ml-2'}
      />
    </button>
  );
}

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

const DESKTOP_COLS = 3;
const DESKTOP_ROWS = 2;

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

  const actualDesktopRows = data.length > 4 ? DESKTOP_ROWS : 1;

  const totalPages = Math.ceil(slideCount / (slidesToShow * actualDesktopRows));

  const isLastPage = currentPage + 1 === totalPages;

  const next = () => {
    sliderRef.current?.slickNext();
  };

  const previous = () => {
    sliderRef.current?.slickPrev();
  };

  const slideSettings: Settings = {
    dots: true,
    infinite: data.length > 6,
    speed: 500,
    initialSlide: 0,
    slidesToShow,
    slidesToScroll: slidesToShow,
    rows: actualDesktopRows,
    slidesPerRow: 1,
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
        breakpoint: 1330,
        settings: {
          swipe: true,
          infinite: data.length > 3,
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
        <SliderArrow direction="left" onClick={previous} />
      )}

      {!isLastPage && !isMobile && (
        <SliderArrow onClick={next} direction="right" />
      )}
    </SliderContainer>
  );
};

export default SliderCustom;
