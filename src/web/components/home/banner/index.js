import { Container } from "@/components/common";
import Slider from "react-slick";
import { BannerItem, BannerWrapper } from "./style";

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
        <Slider {...slideSettings}>
          {items.map(item => (
            <BannerItem key={item.id}>
              <img src={item.media_url} />
            </BannerItem>
          ))}
        </Slider>
      </BannerWrapper>
    </Container>
  );
};

export default Banner;
