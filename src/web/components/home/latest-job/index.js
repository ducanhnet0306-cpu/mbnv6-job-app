import { Container } from '@/components/common';
import {
  LatestJobListWrapper,
  LatestJobList,
  LatestJobTitle,
  LatestJobViewMore,
  LatestJobWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import CommonJobItem from '@/components/common/common-job-item';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';

const LatestJob = ({ title, items, total }) => {
  const router = useRouter();

  const nextTotal = total - items.length;

  const onViewMore = () => {
    router.push(Resources.pages.listing);
  };

  return (
    <Container>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitle>{title}</LatestJobTitle>

          <LatestJobList>
            {items.map(item => (
              <CommonJobItem key={item.id} {...item} />
            ))}
          </LatestJobList>
        </LatestJobListWrapper>

        {nextTotal > 0 && (
          <LatestJobViewMore onClick={onViewMore}>
            {`Xem thêm ${numberWithDots(nextTotal)} tin`}
            <img src="/icons/arrow-right-green.svg" />
          </LatestJobViewMore>
        )}
      </LatestJobWrapper>
    </Container>
  );
};

export default LatestJob;
