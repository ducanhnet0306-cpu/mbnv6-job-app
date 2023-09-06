import { Container } from '@/components/common';
import {
  RecruiterItem,
  RecruiterList,
  RecruiterTitle,
  RecruiterWrapper,
  RecrutierListWrapper,
  Divider
} from './style';
import { numberWithDots } from '@/utils/common';
import { ViewMoreButton } from '@/components/common/form';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';

// View mobile hiển thị max 4 items, desktop 7 items.
const MOBILE_MAX_ITEMS = 4;

const Recruiter = ({ title, items, total }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [recruiters, setRecruiters] = useState([]);

  useEffect(() => {
    if (isMobile) {
      setRecruiters(items.slice(0, MOBILE_MAX_ITEMS));
    } else {
      setRecruiters([...items]);
    }
  }, [isMobile, items]);

  const nextTotal = total - recruiters.length;

  return (
    <Container>
      <RecruiterWrapper>
        <RecrutierListWrapper>
          <RecruiterTitle>
            <h2>{title}</h2>
          </RecruiterTitle>

          <Divider />

          <RecruiterList>
            {recruiters?.map(item => (
              <RecruiterItem key={item.id} {...item} />
            ))}
          </RecruiterList>
        </RecrutierListWrapper>

        {nextTotal > 0 && (
          <ViewMoreButton>
            {`Xem thêm doanh nghiệp`}
            <img src="/icons/arrow-right-green.svg" />
          </ViewMoreButton>
        )}
      </RecruiterWrapper>
    </Container>
  );
};

export default Recruiter;
