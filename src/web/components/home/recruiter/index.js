import { Container } from '@/components/common';
import {
  RecruiterItem,
  RecruiterList,
  RecruiterTitle,
  RecruiterWrapper,
  RecrutierListWrapper,
  SliderContainer
} from './style';
import { ViewMoreButton } from '@/components/common/form';
import PaginationDot from '@/components/common/pagination-dot';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import Slider from 'react-slick';

const limit = 6;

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
        slidesToShow: 2,
        slidesToScroll: 2
      }
    }
  ]
};

const Recruiter = ({ title, items, total }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isMobile) {
      setRecruiters([...items]);
    } else {
      setRecruiters(items.slice(0, limit));
    }
  }, [isMobile, items]);

  const onViewMore = async (offset, limit) => {
    setLoading(true);

    // const resp = await classifiedServices.getSpecials({
    //   offset,
    //   limit,
    //   category_id: Constant.catId,
    //   page_type: 'home'
    // });

    // if (resp.success) {
    //   setRecruiters([...resp.data.items]);
    // }

    setLoading(false);
  };

  return (
    <RecruiterWrapper>
      <Container>
        <RecrutierListWrapper>
          <RecruiterTitle>
            <h2 className="title">{title}</h2>
          </RecruiterTitle>

          {isMobile ? (
            <SliderContainer>
              <Slider {...slideSettings}>
                {recruiters?.map(item => (
                  <RecruiterItem key={item.id} {...item} />
                ))}
              </Slider>
            </SliderContainer>
          ) : (
            <>
              <RecruiterList>
                {recruiters?.map(item => (
                  <RecruiterItem key={item.id} {...item} />
                ))}
              </RecruiterList>

              <PaginationDot
                total={total}
                limit={6}
                onViewMore={onViewMore}
                loading={loading}
              />
            </>
          )}
        </RecrutierListWrapper>
      </Container>
    </RecruiterWrapper>
  );
};

export default Recruiter;
