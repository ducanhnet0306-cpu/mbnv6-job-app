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
import { gaPostItemEvent } from '@/utils/ga';
import CommonJobItemHome from '@/components/common/common-job-item-home';
import { FC, useState } from 'react';

import Link from 'next/link';
import { numberWithDots } from '@/utils/common';
import { useAppContext } from '@/context';
import ContainerWrapperV3 from '@/components/container-block';

const limitMobile = 6;

type LatestItemType = 'job' | 'business';

interface JobItem {
  id: string | number;
  [key: string]: any;
}

interface LatestJobProps {
  title: string;
  items: JobItem[];
  total?: number;
  categoryConfig?: Record<string, any>;
  trackingIds?: Record<string, any>;
  typeItem?: LatestItemType;
}

const TypeLatestItem: Record<LatestItemType, LatestItemType> = {
  job: 'job',
  business: 'business'
};

const LatestJob: FC<LatestJobProps> = ({
  title,
  items,
  total = 0,
  categoryConfig = {},
  trackingIds,
  typeItem = 'job'
}) => {
  const {
    state: {
      user: { self, jobseeker }
    }
  } = useAppContext();

  const [latestJobItems] = useState<JobItem[]>(() => {
    if (items?.length > 0) {
      return items.map((item, index) => ({
        ...item,
        pcOnly: index >= limitMobile
      }));
    }
    return [];
  });

  const onClickItem = (item: JobItem, post_listing: string): void => {
    gaPostItemEvent(
      'select_job',
      categoryConfig,
      item,
      post_listing,
      self,
      jobseeker
    );
  };

  const IconSrc = (type: LatestItemType): string => {
    switch (type) {
      case TypeLatestItem.business:
        return '/icons/48/business-latest-icon-home.svg';
      default:
        return '/icons/48/job-latest-icon-home.svg';
    }
  };

  const renderViewMore = () => {
    let href = Resources.pages.listing;
    let viewTitle = `Xem thêm ${numberWithDots(total)} tin tuyển dụng`;

    if (typeItem === TypeLatestItem.business) {
      href = `${href}?job_sort=${Constant.sort_type_business}`;
      viewTitle = `Xem thêm ${numberWithDots(total)} tin doanh nghiệp`;
    }

    return (
      <ViewAllWrapper>
        <ViewMore>
          <Link href={href}>{viewTitle}</Link>
        </ViewMore>
        <IconViewAll alt="" src="/icons/24/arrow-right-blue.svg" />
      </ViewAllWrapper>
    );
  };

  return (
    <ContainerWrapperV3>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitleWrapper>
            <div className="title-content">
              <LatestJobTitle>
                <IconJobTitle src={IconSrc(typeItem)} alt="" />
                <h2 className="title">{title}</h2>
              </LatestJobTitle>
            </div>
          </LatestJobTitleWrapper>

          <LineTop />

          <LatestJobList>
            {latestJobItems.map((item, index) => (
              <CommonJobItemHome
                key={`${item.id}-${index}}`}
                item={item}
                onTrackingGA={onClickItem}
                post_listing={Constant.ga.post_list_name.latest}
                trackingIds={trackingIds}
              />
            ))}
          </LatestJobList>
        </LatestJobListWrapper>

        {renderViewMore()}
      </LatestJobWrapper>
    </ContainerWrapperV3>
  );
};

export default LatestJob;
