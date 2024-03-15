import { Container, LineHR } from '@/components/common';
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
import CommonJobItemHome from '@/components/common/common-job-item-home';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import { trackingImpression } from '@/utils/listing';

const limitMobile = 6;

const LatestJob = ({
  title,
  items,
  total,
  categoryConfig,
  subTitle,
  trackingIds
}) => {
  const router = useRouter();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [latestJobItems, setLatestJobItems] = useState([]);
  const [nextTotal, setNextTotal] = useState();

  useEffect(() => {
    if (isMobile) {
      setLatestJobItems(items.slice(0, limitMobile));
    } else {
      setLatestJobItems(items);
    }
  }, [isMobile]);

  useEffect(() => {
    if (latestJobItems.length > 0) {
      setNextTotal(total - latestJobItems.length);
    }
  }, [latestJobItems]);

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
              <h2 className="title">{title}</h2>{' '}
              <img src="/icons/lightning.svg" alt="" />
            </LatestJobTitle>
            {subTitle && <LatestJobSubTitle>{subTitle}</LatestJobSubTitle>}
          </LatestJobTitleWrapper>

          {!isMobile && <LineHR />}

          <LatestJobList>
            {latestJobItems.map(item => (
              <CommonJobItemHome
                key={item.id}
                item={item}
                onTrackingGA={onClickItem}
                post_listing={Constant.ga.post_list_name.latest}
                trackingIds={trackingIds}
              />
            ))}
          </LatestJobList>
        </LatestJobListWrapper>

        {nextTotal > 0 && (
          <ViewMoreButton onClick={onViewMore}>
            {`Xem thêm ${numberWithDots(nextTotal)} tin`}
            <img src="/icons/arrow-right-green.svg" alt="" />
          </ViewMoreButton>
        )}
      </LatestJobWrapper>
    </Container>
  );
};

export default LatestJob;
