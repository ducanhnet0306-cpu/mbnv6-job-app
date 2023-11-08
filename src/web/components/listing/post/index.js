import { useEffect, useState } from 'react';
import {
  JobListWrapper,
  JobItem,
  SimilarWrapper,
  SortByWrapper,
  SortByRadioWrapper,
  Radio,
  JobContainer,
  SpecialJobWrapper,
  SpecialJobItem,
  ViewMoreWrapper
} from './style';
import { SplitLine } from '@/components/common';
import { numberWithDots } from '@/utils/common';
import { ViewMoreButton } from '@/components/common/form';
import { SortItems } from '@/utils/listing';
import { Constant } from '@/resources';

export const SpecialJob = ({ specials, categoryConfig, onTrackingGA }) =>
  specials?.length > 0 && (
    <>
      <SpecialJobWrapper>
        {specials.map(item => (
          <SpecialJobItem
            key={item.id}
            item={{ ...item }}
            categoryConfig={categoryConfig}
            onTrackingGA={onTrackingGA}
          />
        ))}
      </SpecialJobWrapper>

      <SplitLine heightMobile={8} heightDesktop={8} />
    </>
  );

export const Similar = ({ similars = [], categoryConfig, onTrackingGA }) => {
  const showSimilar = similars.length > 0;
  if (!showSimilar) return null;

  return (
    <SimilarWrapper>
      <h2 className="panel-title">Có thể bạn đang tìm</h2>

      <JobListWrapper>
        {similars.map((item, index) => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit={index < similars.length - 1}
            categoryConfig={categoryConfig}
            onTrackingGA={onTrackingGA}
            post_listing={Constant.ga.post_list_name.similar}
          />
        ))}
      </JobListWrapper>
    </SimilarWrapper>
  );
};

const ListingPosting = ({
  classifieds,
  similars,
  specials,
  total,
  onViewMore,
  loading,
  filterConfig,
  sortBy,
  onChangeSort,
  categoryConfig,
  jobseeker,
  onTrackingGA
}) => {
  const [sorts, setSorts] = useState(SortItems);

  // useEffect(() => {
  //   if (filterConfig?.filters) {
  //     const sortFieldId = filterConfig?.fields[Constant.filters.field.sort];
  //     if (sortFieldId > 0) {
  //       setSorts(filterConfig.filters[sortFieldId]?.items || []);
  //     }
  //   }
  // }, [filterConfig]);

  const nextTotal = total - classifieds.length;

  return (
    <JobContainer>
      {/* <SortByWrapper>
        <span>Lọc tin theo:</span>
        <SortByRadioWrapper>
          {sorts.map(s => (
            <Radio
              key={s.id}
              id={s.id}
              value={s.id}
              label={s.name}
              checked={sortBy === s.id}
              onCheck={onChangeSort}
            />
          ))}
        </SortByRadioWrapper>
      </SortByWrapper> */}

      <SpecialJob
        specials={specials}
        categoryConfig={categoryConfig}
        onTrackingGA={onTrackingGA}
      />

      <JobListWrapper>
        {classifieds?.map(item => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit
            categoryConfig={categoryConfig}
            onTrackingGA={onTrackingGA}
            post_listing={Constant.ga.post_list_name.listing}
          />
        ))}

        {nextTotal > 0 && (
          <ViewMoreWrapper>
            <ViewMoreButton onClick={onViewMore} disabled={loading}>
              {`Xem thêm ${numberWithDots(nextTotal)} tin`}
              {!loading && <img src="/icons/arrow-right-green.svg" />}
            </ViewMoreButton>
          </ViewMoreWrapper>
        )}
      </JobListWrapper>

      <Similar
        similars={similars}
        categoryConfig={categoryConfig}
        onTrackingGA={onTrackingGA}
      />
    </JobContainer>
  );
};

ListingPosting.defaultProps = {
  classifieds: [],
  specials: [],
  similars: []
};

export default ListingPosting;
