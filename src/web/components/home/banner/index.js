import { ContainerV2, SplitLine } from '@/components/common';
import Slider from 'react-slick';
import { BannerItem, BannerWrapper, SlideWrapper } from './style';
import Link from 'next/link';

const slideSettings = {
  dots: true,
  infinite: true,
  initialSlide: 0,
  slidesToShow: 1,
  slidesToScroll: 1,
  lazyLoad: false,
  autoplay: true,
  autoplaySpeed: 6000,
  variableWidth: true,
  swipe: false,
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
    <ContainerV2>
      <BannerWrapper>
        <SplitLine heightMobile={16} heightDesktop={24} />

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
      </BannerWrapper>
    </ContainerV2>
  );
};

export default Banner;
