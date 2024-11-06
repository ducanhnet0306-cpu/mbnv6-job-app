import {
  SpecialJobContentWrapper,
  SpecialJobItem,
  SpecialJobList,
  SpecialJobTitle,
  SpecialJobTitleWrapper,
  SpecialJobWrapper
} from './style';

import { useEffect, useState } from 'react';
import { classifiedServices } from '@/services';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { Container, SplitLine } from '@/components/common';
import { useAppContext } from '@/context';
import PaginationDot from '@/components/common/pagination-dot';

const limitMobile = 3;
const limitPC = 6;

const SpecialJob = ({
  data = [],
  title,
  categoryConfig,
  jobConfig,
  trackingIds,
  total = 0
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [loading, setLoading] = useState(false);

  const [specialJobItems, setSpecialJobItems] = useState([]);

  useEffect(() => {
    if (data.length > 0) {
      if (isMobile) {
        setSpecialJobItems(data.slice(0, limitMobile));
      } else {
        setSpecialJobItems(data.slice(0, limitPC));
      }
    }
  }, [isMobile]);

  const onViewMore = async (offset, limit) => {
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

                {specialJobItems.length > 0 && (
                  <PaginationDot
                    total={total}
                    limit={isMobile ? limitMobile : limitPC}
                    onViewMore={onViewMore}
                    loading={loading}
                  />
                )}
              </SpecialJobContentWrapper>
            </Container>
          </SpecialJobWrapper>
        </>
      )}
    </>
  );
};

export default SpecialJob;
