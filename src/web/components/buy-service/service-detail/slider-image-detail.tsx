import Image from 'next/image';
import React from 'react';
import Slider, { Settings } from 'react-slick';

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

interface SliderImageDetailProps {
  images?: string[];
}

const SliderImageDetail: React.FC<SliderImageDetailProps> = ({
  images = []
}) => {
  const settings: Settings = {
    dots: true,
    infinite: true,
    initialSlide: 0,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    variableWidth: true,
    swipe: false,
    nextArrow: <SliderArrow direction="right" />,
    prevArrow: <SliderArrow direction="left" />,
    appendDots: dots => (
      <div className="mt-4">
        <ul className="flex items-center justify-center gap-2 list-none p-0 m-0">
          {dots}
        </ul>
      </div>
    ),
    customPaging: () => <div className="dot" />,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          swipe: true,
          arrows: false,
          dots: true
        }
      }
    ]
  };
  return (
    <div className="buy-service-slider relative">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div
            key={index}
            className="rounded-lg min-h-[180px] lg:aspect-auto lg:w-[618px] lg:h-[265px] relative"
          >
            <Image
              src={image}
              alt={`Slide ${index + 1}`}
              width={618}
              height={265}
              priority
              quality={100}
              className="object-cover rounded-lg lg:w-full lg:h-full z-0"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SliderImageDetail;
