import {
  SpecialJobContentWrapper,
  SpecialJobItem,
  SpecialJobList,
  SpecialJobTitle,
  SpecialJobTitleWrapper,
  SpecialJobWrapper
} from './style';
import { useState } from 'react';
import { classifiedServices } from '@/services';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { Container, SplitLine } from '@/components/common';
import { useAppContext } from '@/context';
import PaginationDot from '@/components/common/pagination-dot';

const limitMobile = 3;
const limitPC = 6;
const maxPage = 8;

const SpecialJob = ({
  data = { items: [], total: 0 },
  title,
  categoryConfig = {},
  jobConfig = {},
  trackingIds = []
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [loading, setLoading] = useState(false);
  const [specialJobItems, setSpecialJobItems] = useState(() => {
    if (data?.items?.length > 0) {
      return data.items.map((item, index) => ({
        ...item,
        pcOnly: index >= limitMobile
      }));
    }

    return [];
  });

  const onPageChange = async (offset, limit) => {
    setLoading(true);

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
    dataLayer.push({ ...data, post_listing });
  };

  return (
    <>
      {specialJobItems.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={32} />
          <SpecialJobWrapper>
            <Container>
              <SpecialJobContentWrapper>
                <SpecialJobTitleWrapper>
                  <SpecialJobTitle>
                    <h2 className="title">{title}</h2>
                    <img
                      src="/icons/special-job.svg"
                      width={24}
                      height={24}
                      alt=""
                    />
                  </SpecialJobTitle>
                </SpecialJobTitleWrapper>

                <SpecialJobList>
                  {specialJobItems.map(item => (
                    <SpecialJobItem
                      key={item.id}
                      item={item}
                      onTrackingGA={onTrackingGA}
                      jobConfig={jobConfig}
                      trackingIds={trackingIds}
                    />
                  ))}
                </SpecialJobList>

                <PaginationDot
                  total={data?.total || 0}
                  limit={isMobile ? limitMobile : limitPC}
                  onPageChange={onPageChange}
                  loading={loading}
                  maxDotAllow={maxPage}
                />
              </SpecialJobContentWrapper>
            </Container>
          </SpecialJobWrapper>
        </>
      )}
    </>
  );
};

export default SpecialJob;
