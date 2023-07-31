import {
  QuickJobTitle,
  QuickJobItem,
  QuickJobContainer,
  QuickJobSplitLine
} from "./style";
import Slider from "react-slick";
import { Container } from "@/components/common";

const slideSettings = {
  mobileFirst: true,
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 6,
  slidesToScroll: 3,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  swipe: false,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        arrows: false,
        swipe: false
      }
    }
  ]
};

const QuickJob = ({ title, items }) => {
  return (
    <Container>
      <QuickJobContainer>
        <QuickJobTitle>{title}</QuickJobTitle>

        <QuickJobSplitLine />

        <Slider {...slideSettings}>
          {items.map(item => (
            <QuickJobItem key={item.id} {...item} />
          ))}
        </Slider>
      </QuickJobContainer>
    </Container>
  );
};

export default QuickJob;
