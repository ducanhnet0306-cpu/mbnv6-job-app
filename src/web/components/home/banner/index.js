import Slider from 'react-slick';
import { BannerItem, SlideWrapper } from './style';
import Link from 'next/link';
import Image from 'next/image';

function SliderArrow({ onClick, direction }) {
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

const slideSettings = {
  dots: true,
  infinite: true,
  initialSlide: 0,
  slidesToShow: 1,
  slidesToScroll: 1,
  lazyLoad: false,
  autoplay: true,
  autoplaySpeed: 10000,
  variableWidth: true,
  swipe: false,
  nextArrow: <SliderArrow direction="right" />,
  prevArrow: <SliderArrow direction="left" />,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        arrows: false,
        swipe: true
      }
    }
  ]
};

const Banner = ({ items }) => {
  return (
    <SlideWrapper>
      <Slider {...slideSettings}>
        {items.map(item => (
          <BannerItem key={item.id}>
            <Link
              href={item.url}
              target={item.target_blank ? '_blank' : '_self'}
            >
              <picture>
                <source media="(min-width:992px)" srcSet={item.media_url} />
                <source
                  media="(min-width:768px)"
                  srcSet={item.media_tablet_url}
                />
                <img src={item.media_mobile_url} alt={item.title} />
              </picture>
            </Link>
          </BannerItem>
        ))}
      </Slider>
    </SlideWrapper>
  );
};

export default Banner;
