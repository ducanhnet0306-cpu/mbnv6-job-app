import { Container } from '@/components/common';
import {
  RecruiterItem,
  RecruiterTitle,
  RecruiterWrapper,
  RecrutierListWrapper
} from './style';
import { ViewMoreButton } from '@/components/common/form';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import SliderCustom from '@/components/common/slider-custom';

const limit = 20;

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
        <RecrutierListWrapper isPagination={recruiters.length > 6}>
          <RecruiterTitle>
            <h2 className="title">{title}</h2>
          </RecruiterTitle>

          <SliderCustom
            slidesToShow={6}
            slidesToScroll={6}
            totalSlide={recruiters.length || 0}
          >
            {recruiters?.map(item => (
              <RecruiterItem key={item.id} {...item} />
            ))}
          </SliderCustom>
        </RecrutierListWrapper>
      </Container>
    </RecruiterWrapper>
  );
};

export default Recruiter;
