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
import Image from 'next/image';

const limitMobile = 6;
const limitPC = 9;
const maxPage = 8;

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
    const resp = await classifiedServices.getLatestJobs({
      offset,
      limit
    });

    if (resp.success) {
      setLatestJobItems([...resp.data.items]);
    }
    setLoading(false);
  };

  return (
    <ContainerV2>
      <LatestJobWrapper>
        <LatestJobListWrapper>
          <LatestJobTitleWrapper>
            <div className="title-content">
              <LatestJobTitle>
                <IconJobTitle>
                  <Image
                    layout="fill"
                    src="/icons/48/job-latest-icon-home.svg"
                    alt=""
                  />
                </IconJobTitle>

                <h2 className="title">{title}</h2>
              </LatestJobTitle>
              {subTitle && <LatestJobSubTitle>{subTitle}</LatestJobSubTitle>}
            </div>

            <ViewAllWrapper>
              <ViewMore onClick={onViewMore}> Xem tất cả tin</ViewMore>
              <IconViewAll>
                <Image layout="fill" alt="" src="/icons/quick-view-blue.svg" />
              </IconViewAll>
            </ViewAllWrapper>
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

        <PaginationDot
          total={total}
          limit={currentLimit}
          onPageChange={onPageChange}
          loading={loading}
          maxDotAllow={maxPage}
        />
      </LatestJobWrapper>
    </ContainerV2>
  );
};

export default LatestJob;
