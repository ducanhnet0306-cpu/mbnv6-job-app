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
import { useState } from 'react';
import { classifiedServices } from '@/services';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';
import { Container } from '@/components/common';

const SpecialJob = ({ data, title, categoryConfig }) => {
  const [loading, setLoading] = useState(false);

  const [specialJobs, setSpecialJobs] = useState(
    data || { items: [], next_total: 0 }
  );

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

  const { items, next_total } = specialJobs;

  const onTrackingGA = (item, post_listing) => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({ ...data, post_listing });
  };

  return (
    <>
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
                  categoryConfig={categoryConfig}
                  onTrackingGA={onTrackingGA}
                />
              ))}
            </SpecialJobList>

            {next_total > 0 && (
              <SpecialJobViewMore onClick={onViewMore} disabled={loading}>
                {`Xem thêm ${numberWithDots(next_total)} tin`}
                {!loading && (
                  <img src="/icons/special-down.svg" width={24} height={24} />
                )}
              </SpecialJobViewMore>
            )}
          </SpecialJobContentWrapper>
        </Container>
      </SpecialJobWrapper>
    </>
  );
};

export default SpecialJob;
