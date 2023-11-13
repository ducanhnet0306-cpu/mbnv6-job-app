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
import { Constant, Resources } from '@/resources';
import { ViewMoreButton } from '@/components/common/form';
import { getSelectJobGA } from '@/utils/ga';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';

const LatestJob = ({ title, items, total, categoryConfig }) => {
  const router = useRouter();

  const nextTotal = total - items.length;

  const onViewMore = () => {
    router.push(Resources.pages.listing);
  };

  const onClickItem = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      post_listing
    });
  };

  return (
    <Container>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitle>{title}</LatestJobTitle>
          <LineHR />

          <LatestJobList>
            {items.map(item => (
              <CommonJobItem
                key={item.id}
                item={item}
                hasSplit
                categoryConfig={categoryConfig}
                onTrackingGA={onClickItem}
                post_listing={Constant.ga.post_list_name.latest}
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
