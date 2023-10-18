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
  QuickLinkCreateCV,
  ViewMoreWrapper
} from './style';
import { SplitLine } from '@/components/common';
import { numberWithDots } from '@/utils/common';
import { ViewMoreButton } from '@/components/common/form';
import { SortItems } from '@/utils/listing';

const QuickLinkCreateCVIndex = 9;

export const SpecialJob = ({ specials, categoryConfig }) =>
  specials?.length > 0 && (
    <>
      <SpecialJobWrapper>
        {specials.map(item => (
          <SpecialJobItem
            key={item.id}
            item={{ ...item }}
            categoryConfig={categoryConfig}
          />
        ))}
      </SpecialJobWrapper>

      <SplitLine heightMobile={8} heightDesktop={8} />
    </>
  );

export const Similar = ({ similars = [], categoryConfig }) => {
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
  jobseeker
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

  const top10Classifieds = classifieds.slice(0, QuickLinkCreateCVIndex);
  const restClassifieds = classifieds.slice(QuickLinkCreateCVIndex + 1);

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

      <SpecialJob specials={specials} categoryConfig={categoryConfig} />

      <JobListWrapper>
        {top10Classifieds.map((item, index) => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit={index < top10Classifieds.length - 1}
            categoryConfig={categoryConfig}
          />
        ))}
      </JobListWrapper>

      {!jobseeker && <QuickLinkCreateCV />}

      <JobListWrapper>
        {restClassifieds.map(item => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit
            categoryConfig={categoryConfig}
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

      <Similar similars={similars} categoryConfig={categoryConfig} />
    </JobContainer>
  );
};

ListingPosting.defaultProps = {
  classifieds: [],
  specials: [],
  similars: []
};

export default ListingPosting;
