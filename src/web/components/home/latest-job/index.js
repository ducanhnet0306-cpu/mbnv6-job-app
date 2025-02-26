import { ContainerV2 } from '@/components/common';
import {
  LatestJobListWrapper,
  LatestJobList,
  LatestJobTitle,
  LatestJobWrapper,
  LatestJobTitleWrapper,
  ViewMore,
  IconJobTitle,
  ViewAllWrapper,
  IconViewAll,
  LineTop
} from './style';
import { Constant, Resources } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import CommonJobItemHome from '@/components/common/common-job-item-home';
import { useAppContext } from '@/context';
import { useState } from 'react';
import PaginationDot from '@/components/common/pagination-dot';
import { classifiedServices } from '@/services';

import Link from 'next/link';

const limitMobile = 6;
const limitPC = 9;

const TypeLatestItem = {
  job: 'job',
  // Tin đăng từ doanh nghiệp
  business: 'business'
};

const LatestJob = ({
  title,
  items = [],
  total = 0,
  categoryConfig = {},
  trackingIds = [],
  typeItem = ''
}) => {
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
    const { success, list } = await callListByTypeItem(typeItem, offset, limit);
    if (success) {
      setLatestJobItems(list);
    }

    setLoading(false);
  };

  const getKey = item => `${page}_${item.id}`;

  const IconSrc = type => {
    switch (type) {
      case TypeLatestItem.business:
        return '/icons/48/business-latest-icon-home.svg';
      default:
        return '/icons/48/job-latest-icon-home.svg';
    }
  };

  const callListByTypeItem = async (type, offset, limit) => {
    switch (type) {
      // Tin đăng từ doanh nghiệp
      case TypeLatestItem.business: {
        const resp = await classifiedServices.getLatestEnterprise({
          offset,
          limit
        });
        if (resp.success) {
          return { success: resp.success, list: [...resp.data.items] };
        }
        return { success: false, list: [] };
      }

      default: {
        const resp = await classifiedServices.getLatestJobs({
          offset,
          limit
        });
        if (resp.success) {
          return { success: resp?.success, list: [...resp.data.items] };
        }
        return { success: false, list: [] };
      }
    }
  };

  const renderViewMore = () => {
    let href = Resources.pages.listing;
    // Sort listing by id: 3001
    if (typeItem === TypeLatestItem.business) {
      href = `${href}?job_sort=${Constant.sort_type_business}`;
    }
    return (
      <ViewAllWrapper>
        <ViewMore>
          <Link href={href}>Xem tất cả tin</Link>
        </ViewMore>
        <IconViewAll alt="" src="/icons/quick-view-blue.svg" />
      </ViewAllWrapper>
    );
  };
  return (
    <ContainerV2>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitleWrapper>
            <div className="title-content">
              <LatestJobTitle>
                <IconJobTitle src={IconSrc(typeItem)} alt="" />

                <h2 className="title">{title}</h2>
              </LatestJobTitle>
            </div>
            {renderViewMore()}
          </LatestJobTitleWrapper>

          <LineTop />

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
