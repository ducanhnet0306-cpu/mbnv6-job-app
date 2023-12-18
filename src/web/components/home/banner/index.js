import { Container, SplitLine } from '@/components/common';
import Slider from 'react-slick';
import { BannerItem, BannerWrapper, SlideWrapper } from './style';
import Link from 'next/link';

const slideSettings = {
  dots: true,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 1,
  slidesToScroll: 1,
  lazyLoad: false,
  autoplay: true,
  variableWidth: true,
  swipe: true,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        arrows: false
      }
    }
  ]
};

const Banner = ({ items }) => {
  return (
    <Container>
      <BannerWrapper>
        <SplitLine heightMobile={16} heightDesktop={32} />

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
    </Container>
  );
};

export default Banner;
