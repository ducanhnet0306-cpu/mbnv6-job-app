import { ContainerV2, LineHR } from '@/components/common';
import {
  LatestJobListWrapper,
  LatestJobList,
  LatestJobTitle,
  LatestJobWrapper,
  LatestJobSubTitle,
  LatestJobTitleWrapper,
  ViewMore,
  IconJobTitle,
  ViewAllWrapper,
  IconViewAll
} from './style';
import { useRouter } from 'next/router';
import { Constant, Resources } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import CommonJobItemHome from '@/components/common/common-job-item-home';
import { useAppContext } from '@/context';
import { useState } from 'react';
import PaginationDot from '@/components/common/pagination-dot';
import { classifiedServices } from '@/services';

const limitMobile = 6;
const limitPC = 9;

const LatestJob = ({
  title,
  items = [],
  total = 0,
  categoryConfig = {},
  subTitle,
  trackingIds = []
}) => {
  const router = useRouter();

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  /** page: dùng để tạo id cho tin mới nhất. Không dùng trực tiếp item.id vì có thể xảy ra trùng key do cơ chế
   * đẩy tin mới lên đâu có thể gây ra trùng id.
   */
  const [page, setPage] = useState(1);

  const [latestJobItems, setLatestJobItems] = useState(() => {
    if (items?.length > 0) {
      return items.map((item, index) => ({
        ...item,
        pcOnly: index >= limitMobile
      }));
    }

    return [];
  });
  const [loading, setLoading] = useState(false);
  const currentLimit = isMobile ? limitMobile : limitPC;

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

  const onPageChange = async (offset, limit) => {
    setLoading(true);

    setPage(offset / limit + 1);

    const resp = await classifiedServices.getLatestJobs({
      offset,
      limit
    });

    if (resp.success) {
      setLatestJobItems([...resp.data.items]);
    }
    setLoading(false);
  };

  const getKey = item => `${page}_${item.id}`;

  return (
    <ContainerV2>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitleWrapper>
            <div className="title-content">
              <LatestJobTitle>
                <IconJobTitle src="/icons/48/job-latest-icon-home.svg" alt="" />

                <h2 className="title">{title}</h2>
              </LatestJobTitle>
              {subTitle && <LatestJobSubTitle>{subTitle}</LatestJobSubTitle>}
            </div>

            <ViewAllWrapper>
              <ViewMore onClick={onViewMore}>Xem tất cả tin</ViewMore>
              <IconViewAll alt="" src="/icons/quick-view-blue.svg" />
            </ViewAllWrapper>
          </LatestJobTitleWrapper>

          {!isMobile && <LineHR />}

          <LatestJobList>
            {latestJobItems.map(item => (
              <CommonJobItemHome
                key={getKey(item)}
                item={item}
                onTrackingGA={onClickItem}
                post_listing={Constant.ga.post_list_name.latest}
                trackingIds={trackingIds}
              />
            ))}
          </LatestJobList>
        </LatestJobListWrapper>

        <PaginationDot
          total={total}
          limit={currentLimit}
          onPageChange={onPageChange}
          loading={loading}
        />
      </LatestJobWrapper>
    </ContainerV2>
  );
};

export default LatestJob;
