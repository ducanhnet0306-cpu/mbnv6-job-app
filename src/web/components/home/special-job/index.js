import { Container } from '@/components/common';
import {
  SpecialJobBackground,
  SpecialJobContent,
  SpecialJobItem,
  SpecialJobList,
  SpecialJobListWrapper,
  SpecialJobTitle,
  SpecialJobViewMore
} from './style';
import { numberWithDots } from '@/utils/common';
import { useState } from 'react';
import { classifiedServices } from '@/services';
import { Constant } from '@/resources';

const SpecialJob = ({ data }) => {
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

  return (
    <Container>
      <SpecialJobBackground />

      <SpecialJobContent>
        <SpecialJobTitle>
          <h2>Việc làm nổi bật</h2>
          <img src="/icons/special-job.svg" width={32} height={32} />
        </SpecialJobTitle>

        <SpecialJobListWrapper>
          <SpecialJobList>
            {items.map(item => (
              <SpecialJobItem key={item.id} {...item} />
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
        </SpecialJobListWrapper>
      </SpecialJobContent>
    </Container>
  );
};

export default SpecialJob;
