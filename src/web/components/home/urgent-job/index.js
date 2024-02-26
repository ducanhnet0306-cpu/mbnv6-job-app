import { Container } from '@/components/common';
import {
  UrgentJobListWrapper,
  UrgentJobItem,
  UrgentJobList,
  UrgentJobTitleWrapper,
  UrgentJobWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import { ViewMoreButton } from '@/components/common/form';

const UrgentJob = ({ title, items, next_total }) => {
  return (
    <Container>
      <UrgentJobWrapper>
        <UrgentJobListWrapper>
          <UrgentJobTitleWrapper>
            <h2>{title}</h2>
            <img
              src="/icons/urgent-job.svg"
              width="24px"
              height="24px"
              alt=""
            />
          </UrgentJobTitleWrapper>

          <UrgentJobList>
            {items.map(item => (
              <UrgentJobItem key={item.id} {...item} />
            ))}
          </UrgentJobList>
        </UrgentJobListWrapper>

        {next_total > 0 && (
          <ViewMoreButton>
            {`Xem thêm ${numberWithDots(next_total)} tin`}
            <img src="/icons/arrow-right-green.svg" alt="" />
          </ViewMoreButton>
        )}
      </UrgentJobWrapper>
    </Container>
  );
};

export default UrgentJob;
