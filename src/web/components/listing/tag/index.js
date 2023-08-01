import { Container } from "@/components/common";
import { ListingTagItem, ListingTagWrapper } from "./style";
import Slider from "react-slick";

const slideSettings = {
  mobileFirst: true,
  dots: false,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 5,
  slidesToScroll: 3,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  swipe: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 992,
      settings: {}
    }
  ]
};

const ListingTag = ({ items }) => {
  return (
    <Container>
      <ListingTagWrapper>
        <Slider {...slideSettings}>
          {items.map(item => (
            <ListingTagItem key={item.id} {...item} />
          ))}
        </Slider>
      </ListingTagWrapper>
    </Container>
  );
};

export default ListingTag;
