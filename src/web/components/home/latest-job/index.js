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
import { useState } from 'react';

import Link from 'next/link';
import { numberWithDots } from '@/utils/common';
import { useAppContext } from '@/context';

const limitMobile = 6;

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
      user: { self, jobseeker }
    }
  } = useAppContext();
  const [latestJobItems, setLatestJobItems] = useState(() => {
    if (items?.length > 0) {
      return items.map((item, index) => ({
        ...item,
        pcOnly: index >= limitMobile
      }));
    }

    return [];
  });

  const onClickItem = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      user_id: self?.id ?? null,
      jobseeker_id: jobseeker?.user_id ?? null,
      post_listing
    });
  };

  const IconSrc = type => {
    switch (type) {
      case TypeLatestItem.business:
        return '/icons/48/business-latest-icon-home.svg';
      default:
        return '/icons/48/job-latest-icon-home.svg';
    }
  };

  const renderViewMore = () => {
    let href = Resources.pages.listing;
    let title = `Xem thêm ${numberWithDots(total)} tin tuyển dụng`;
    // Sort listing by id: 3001
    if (typeItem === TypeLatestItem.business) {
      href = `${href}?job_sort=${Constant.sort_type_business}`;
      title = `Xem thêm ${numberWithDots(total)} tin doanh nghiệp`;
    }

    return (
      <ViewAllWrapper>
        <ViewMore>
          <Link href={href}>{title}</Link>
        </ViewMore>
        <IconViewAll alt="" src="/icons/24/arrow-right-blue.svg" />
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
          </LatestJobTitleWrapper>

          <LineTop />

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

        {renderViewMore()}
      </LatestJobWrapper>
    </ContainerV2>
  );
};

export default LatestJob;
