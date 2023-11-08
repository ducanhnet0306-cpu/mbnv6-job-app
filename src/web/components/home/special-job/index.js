import {
  SpecialJobItem,
  SpecialJobList,
  SpecialJobTitle,
  SpecialJobViewMore,
  SpecialJobWrapper
} from './style';
import { numberWithDots } from '@/utils/common';
import { useState } from 'react';
import { classifiedServices } from '@/services';
import { Constant } from '@/resources';
import { getSelectJobGA } from '@/utils/ga';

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

  const onClickItem = item => {
    const data = getSelectJobGA(item, categoryConfig);
    dataLayer.push({
      ...data,
      post_listing: Constant.ga.post_list_name.special
    });
  };

  return (
    <SpecialJobWrapper>
      <SpecialJobTitle>
        <h2>{title}</h2>
        <img src="/icons/special-job.svg" width={32} height={32} />
      </SpecialJobTitle>

      <SpecialJobList>
        {items.map(item => (
          <SpecialJobItem
            key={item.id}
            item={item}
            categoryConfig={categoryConfig}
            onClick={() => onClickItem(item)}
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
    </SpecialJobWrapper>
  );
};

export default SpecialJob;
