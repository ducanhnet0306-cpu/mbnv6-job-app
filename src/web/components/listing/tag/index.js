import {
  ListingCatWrapper,
  SlickSliderWithNoSSR,
  SlickSliderWrapper,
  SliderWrapper
} from './style';
import Link from 'next/link';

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
  swipe: true,
  arrows: true,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: false
      }
    }
  ]
};

const getBgColor = index => {
  switch (index) {
    case 0:
      return '#F5F1FD';
    case 1:
      return '#FFFCED';
    case 2:
      return '#FFF0F1';
    case 3:
      return '#ECF6FE';
    case 4:
      return '#EFFFF4';
    default:
      break;
  }
};

const ListingTag = ({ items, hasBackground }) => {
  const breakNameListingCat = name => {
    let nameArr = name.split(' ');
    if (nameArr.length > 3) {
      const idxBreak = parseInt(nameArr.length / 2);
      nameArr.splice(idxBreak, 0, '<br/>');
      return nameArr.join(' ');
    } else {
      return name;
    }
  };

  const listTags =
    items?.length > 0 &&
    items.map((item, index) => (
      <SliderWrapper key={item.id} bgColor={getBgColor((index + 1) % 5)}>
        <Link
          href={item.url}
          dangerouslySetInnerHTML={{ __html: breakNameListingCat(item.name) }}
        />
      </SliderWrapper>
    ));

  return (
    <ListingCatWrapper hasBackground={hasBackground}>
      <SlickSliderWrapper>
        <SlickSliderWithNoSSR {...slideSettings}>
          {listTags}
        </SlickSliderWithNoSSR>
      </SlickSliderWrapper>
    </ListingCatWrapper>
  );
};

export default ListingTag;
