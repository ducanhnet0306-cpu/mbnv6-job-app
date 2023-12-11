import { Container } from '@/components/common';
import {
  LatestJobListWrapper,
  LatestJobList,
  LatestJobTitle,
  LatestJobWrapper,
  LatestJobSubTitle,
  LatestJobTitleWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';
import { ViewMoreButton } from '@/components/common/form';
import { getSelectJobGA } from '@/utils/ga';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import CommonJobItemHome from '@/components/common/common-job-item-home';
import { useAppContext } from '@/context';

const LatestJob = ({ title, items, total, categoryConfig, subTitle }) => {
  const router = useRouter();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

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
          <LatestJobTitleWrapper>
            <LatestJobTitle>
              <span>{title}</span> <img src="/icons/lightning.svg" />
            </LatestJobTitle>
            <LatestJobSubTitle>{subTitle}</LatestJobSubTitle>
          </LatestJobTitleWrapper>

          {!isMobile && <LineHR />}

          <LatestJobList>
            {items.map(item => (
              <CommonJobItemHome
                key={item.id}
                item={item}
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
