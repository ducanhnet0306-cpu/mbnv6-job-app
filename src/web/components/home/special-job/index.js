import {
  IconSpecialJob,
  SpecialJobContentWrapper,
  SpecialJobItem,
  SpecialJobList,
  SpecialJobTitle,
  SpecialJobTitleWrapper
} from './style';
import { useState } from 'react';
import { classifiedServices } from '@/services';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { ContainerV2, SplitLine } from '@/components/common';
import { useAppContext } from '@/context';
import PaginationDot from '@/components/common/pagination-dot';

const limitMobile = 3;
const limitPC = 6;

const SpecialJob = ({
  items = [],
  total = 0,
  title,
  categoryConfig = {},
  trackingIds = []
}) => {
  const {
    state: {
      common: { isMobile },
      user: { self, jobseeker }
    }
  } = useAppContext();

  /** page: dùng để tạo id cho tin nổi bật. Không dùng trực tiếp item.id vì có thể xảy ra trùng key do cơ chế
   * xoay vòng của tin nổi bật gây ra trùng id.
   */
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [specialJobItems, setSpecialJobItems] = useState(() => {
    if (items?.length > 0) {
      return items.map((item, index) => ({
        ...item,
        pcOnly: index >= limitMobile
      }));
    }

    return [];
  });

  const onPageChange = async (offset, limit) => {
    setLoading(true);

    setPage(offset / limit + 1);

    const resp = await classifiedServices.getSpecials({
      offset,
      limit,
      category_id: Constant.catId,
      page_type: 'home'
    });

    if (resp.success) {
      setSpecialJobItems([...resp.data.items]);
    }

    setLoading(false);
  };

  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      user_id: self?.id ?? null,
      jobseeker_id: jobseeker?.user_id ?? null,
      post_listing
    });
  };

  const getKey = item => `${page}_${item.id}`;

  return (
    <>
      {specialJobItems.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={24} />
          <ContainerV2>
            <SpecialJobContentWrapper>
              <SpecialJobTitleWrapper>
                <SpecialJobTitle>
                  <IconSpecialJob src="/icons/special-job.svg" alt="" />

                  <h2 className="title">{title}</h2>
                </SpecialJobTitle>
              </SpecialJobTitleWrapper>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '12px' }}>
                <SpecialJobList>
                  {specialJobItems.map(item => (
                    <SpecialJobItem
                      key={getKey(item)}
                      item={item}
                      onTrackingGA={onTrackingGA}
                      trackingIds={trackingIds}
                    />
                  ))}
                </SpecialJobList>

                <PaginationDot
                  total={total}
                  limit={isMobile ? limitMobile : limitPC}
                  onPageChange={onPageChange}
                  loading={loading}
                />
              </div>
            </SpecialJobContentWrapper>
          </ContainerV2>
        </>
      )}
    </>
  );
};

export default SpecialJob;
