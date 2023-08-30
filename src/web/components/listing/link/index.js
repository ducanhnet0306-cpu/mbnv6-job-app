import Slider from 'react-slick';
import { ListingLinkItem, ListingLinkWrapper } from './style';
import { Container } from '@/components/common';

const slideSettings = {
  dots: true,
  infinite: false,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 5,
  slidesToScroll: 5,
  lazyLoad: false,
  autoplay: false,
  variableWidth: true,
  swipe: false,
  arrows: true,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        arrows: false,
        slidesToShow: 1,
        rows: 2,
        slidesPerRow: 4,
        slidesToScroll: 1,
        swipe: true
      }
    }
  ]
};

const ListingLink = ({ items, filters }) => {
  const catId = filters.category_id.id;

  return (
    <Container>
      <ListingLinkWrapper>
        <Slider {...slideSettings}>
          {items.map(item => (
            <ListingLinkItem key={item.id} item={item} catId={catId} />
          ))}
        </Slider>
      </ListingLinkWrapper>
    </Container>
  );
};

export default ListingLink;
