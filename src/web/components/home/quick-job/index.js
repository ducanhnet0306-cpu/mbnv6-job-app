import {
  QuickJobTitle,
  QuickJobItem,
  QuickJobContainer,
  QuickJobSplitLine
} from './style';
import Slider from 'react-slick';
import { Container } from '@/components/common';

const slideSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 6,
  slidesToScroll: 6,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  swipe: false,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        arrows: false,
        swipe: true,
        slidesToShow: 3,
        slidesToScroll: 3
      }
    }
  ]
};

const QuickJob = ({ title, items }) => {
  return (
    <Container>
      <QuickJobContainer>
        <QuickJobTitle>
          <img src="/images/find-job-icon.png" width={36} height={36} alt="" />
          <h2 className="title">{title}</h2>
        </QuickJobTitle>

        <QuickJobSplitLine />

        <Slider {...slideSettings}>
          {items.map(item => (
            <QuickJobItem key={item.id} item={{ ...item }} />
          ))}
        </Slider>
      </QuickJobContainer>
    </Container>
  );
};

export default QuickJob;
