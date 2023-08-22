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

const Recruiter = ({ title, items, total }) => {
  const nextTotal = total - items.length;

  return (
    <Container>
      <RecruiterWrapper>
        <RecrutierListWrapper>
          <RecruiterTitle>
            <h2>{title}</h2>
          </RecruiterTitle>

          <Divider />

          <RecruiterList>
            {items?.map(item => (
              <RecruiterItem key={item.id} {...item} />
            ))}
          </RecruiterList>
        </RecrutierListWrapper>

        {nextTotal > 0 && (
          <ViewMoreButton>
            {`Xem thêm ${numberWithDots(nextTotal)} doanh nghiệp`}
            <img src="/icons/arrow-right-green.svg" />
          </ViewMoreButton>
        )}
      </RecruiterWrapper>
    </Container>
  );
};

export default Recruiter;
