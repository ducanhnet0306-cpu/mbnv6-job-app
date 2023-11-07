import { Container } from '@/components/common';
import {
  LatestJobListWrapper,
  LatestJobList,
  LatestJobTitle,
  LatestJobWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import CommonJobItem from '@/components/common/common-job-item';
import { useRouter } from 'next/router';
import { Resources } from '@/resources';
import { ViewMoreButton } from '@/components/common/form';
import { getJobGA } from '@/utils/ga';

const LatestJob = ({ title, items, total, categoryConfig }) => {
  const router = useRouter();

  const nextTotal = total - items.length;

  const onViewMore = () => {
    router.push(Resources.pages.listing);
  };

  const onClickItem = item => {
    const data = getJobGA(item);
    dataLayer.push({ ...data, event: 'select_job' });
  };

  return (
    <Container>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitle>{title}</LatestJobTitle>

          <LatestJobList>
            {items.map(item => (
              <CommonJobItem
                key={item.id}
                item={item}
                hasSplit
                categoryConfig={categoryConfig}
                onClickItem={onClickItem}
              />
            ))}
          </LatestJobList>
        </LatestJobListWrapper>

        {nextTotal > 0 && (
          <ViewMoreButton onClick={onViewMore}>
            {`Xem thêm ${numberWithDots(nextTotal)} tin`}
            <img src="/icons/arrow-right-green.svg" />
          </ViewMoreButton>
        )}
      </LatestJobWrapper>
    </Container>
  );
};

export default LatestJob;
