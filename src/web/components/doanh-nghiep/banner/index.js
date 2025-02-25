import Link from 'next/link';
import React from 'react';
import Slider from 'react-slick';
import { BannerItem, SlideWrapper } from './style';

const slideSettings = {
  dots: true,
  infinite: true,
  initialSlide: 0,
  slidesToShow: 1,
  slidesToScroll: 1,
  lazyLoad: false,
  autoplay: true,
  autoplaySpeed: 5000,
  variableWidth: true,
  swipe: false,
  arrow: false,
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
                  media="(min-width:767px)"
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
