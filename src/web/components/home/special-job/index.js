import {
  SpecialJobContentWrapper,
  SpecialJobItem,
  SpecialJobList,
  SpecialJobTitle,
  SpecialJobTitleWrapper,
  SpecialJobViewMore,
  SpecialJobWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import { useEffect, useState } from 'react';
import { classifiedServices } from '@/services';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { Container, SplitLine } from '@/components/common';
import { useAppContext } from '@/context';

const limitMobile = 3;
const limitPC = 6;

const SpecialJob = ({
  data,
  title,
  categoryConfig,
  jobConfig,
  trackingIds
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const [loading, setLoading] = useState(false);
  const [specialJobs, setSpecialJobs] = useState(
    data || { items: [], total: 0 }
  );
  const [specialJobItems, setSpecialJobItems] = useState([]);
  const [nextTotal, setNextTotal] = useState();

  const { items, total } = specialJobs;

  useEffect(() => {
    if (isMobile) {
      setSpecialJobItems(items.slice(0, limitMobile));
    } else {
      setSpecialJobItems(items);
    }
  }, [isMobile]);

  useEffect(() => {
    if (specialJobItems.length > 0) {
      setNextTotal(total - specialJobItems.length);
    }
  }, [specialJobItems]);

  const onViewMore = async () => {
    setLoading(true);

    const resp = await classifiedServices.getSpecials({
      offset: specialJobItems.length,
      limit: isMobile ? limitMobile : limitPC,
      category_id: Constant.catId,
      page_type: 'home'
    });
    if (resp.success) {
      setSpecialJobs({
        total: resp.data.total,
        items: [...specialJobs.items, ...resp.data.items]
      });
      setSpecialJobItems([...specialJobItems, ...resp.data.items]);
    }

    setLoading(false);
  };

  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({ ...data, post_listing });
  };

  console.log('specialJobItems >>', specialJobItems);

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

                {nextTotal > 0 && (
                  <SpecialJobViewMore onClick={onViewMore} disabled={loading}>
                    {`Xem thêm ${numberWithDots(nextTotal)} tin`}
                    {!loading && (
                      <img
                        src="/icons/special-down.svg"
                        width={24}
                        height={24}
                        alt=""
                      />
                    )}
                  </SpecialJobViewMore>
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
