import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowLRight, SliderContainer } from './style';
import Slider from 'react-slick';

const SliderCustom = ({
  children,
  slidesToShow,
  slidesToScroll,
  totalSlide
}) => {
  let sliderRef = useRef(null);
  const [index, setIndex] = useState(0);

  const next = () => {
    sliderRef.slickNext();
  };
  const previous = () => {
    sliderRef.slickPrev();
  };

  const slideSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    initialSlide: 0,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToScroll,
    lazyLoad: false,
    autoplay: false,
    variableWidth: true,
    swipe: false,
    arrows: false,
    appendDots: dots => {
      const isDisabled = index + slidesToScroll >= totalSlide;
      return (
        <div>
          <ArrowLeft
            disable={index == 0}
            onClick={previous}
            className="pc-only"
          />
          {dots}
          <ArrowLRight
            disable={isDisabled}
            onClick={!isDisabled ? next : () => {}}
            className="pc-only"
          />
        </div>
      );
    },
    customPaging: i => (
      <div>
        <Image
          src="/icons/16/dot.svg"
          width={16}
          height={16}
          alt="dot"
          className="dot-image"
        />
        <Image
          src="/icons/16/dot-active.svg"
          width={16}
          height={16}
          alt="dot active"
          className="dot-image-active"
        />
      </div>
    ),
    beforeChange: (current, next) => {
      setIndex(next);
    },
    dotsClass: 'slick-dots custom-dot-class',
    responsive: [
      {
        breakpoint: 992,
        settings: {
          arrows: false,
          swipe: true,
          slidesToShow: 2,
          slidesToScroll: 2,
          dots: false
        }
      }
    ]
  };

  return (
    <SliderContainer>
      <Slider
        ref={slider => {
          sliderRef = slider;
        }}
        {...slideSettings}
      >
        {children}
      </Slider>
    </SliderContainer>
  );
};

export default SliderCustom;
