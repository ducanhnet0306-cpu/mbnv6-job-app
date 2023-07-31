import { Container, SplitLine } from "@/components/common";
import Slider from "react-slick";
import { BannerItem, BannerWrapper, SlideWrapper } from "./style";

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
  swipe: true
};

const Banner = ({ items }) => {
  return (
    <Container>
      <BannerWrapper>
        <SplitLine heightMobile={15} heightDesktop={20} />

        <SlideWrapper>
          <Slider {...slideSettings}>
            {items.map(item => (
              <BannerItem key={item.id}>
                <img src={item.media_url} />
              </BannerItem>
            ))}
          </Slider>
        </SlideWrapper>
      </BannerWrapper>
    </Container>
  );
};

export default Banner;
