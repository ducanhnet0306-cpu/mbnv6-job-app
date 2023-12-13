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
import { Container } from '@/components/common';

const limit = 6;

const SpecialJob = ({ data, title, categoryConfig, jobConfig }) => {
  const [loading, setLoading] = useState(false);

  const [specialJobs, setSpecialJobs] = useState(
    data || { items: [], next_total: 0 }
  );

  const { items, next_total } = specialJobs;

  const onViewMore = async () => {
    setLoading(true);

    const resp = await classifiedServices.getSpecials({
      offset: specialJobs.items.length,
      limit: 10,
      category_id: Constant.catId
    });
    if (resp.success) {
      setSpecialJobs({
        next_total: resp.data.next_total,
        items: [...specialJobs.items, ...resp.data.items]
      });
    }

    setLoading(false);
  };

  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({ ...data, post_listing });
  };

  return (
    <>
      {items.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={32} />
          <SpecialJobWrapper>
            <Container>
              <SpecialJobContentWrapper>
                <SpecialJobTitleWrapper>
                  <SpecialJobTitle>
                    <span>{title}</span>
                    <img src="/icons/special-job.svg" width={24} height={24} />
                  </SpecialJobTitle>

                  <span className="sub-title">
                    Tin đăng có tỉ lệ tìm được việc cao
                  </span>
                </SpecialJobTitleWrapper>

                <SpecialJobList>
                  {items.map(item => (
                    <SpecialJobItem
                      key={item.id}
                      item={item}
                      onTrackingGA={onTrackingGA}
                      jobConfig={jobConfig}
                    />
                  ))}
                </SpecialJobList>

                {next_total > 0 && (
                  <SpecialJobViewMore onClick={onViewMore} disabled={loading}>
                    {`Xem thêm ${numberWithDots(next_total)} tin`}
                    {!loading && (
                      <img
                        src="/icons/special-down.svg"
                        width={24}
                        height={24}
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
