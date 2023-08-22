import { useState } from 'react';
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
  SilimarList,
  ViewMoreWrapper
} from './style';
import { SplitLine } from '@/components/common';
import { numberWithDots } from '@/utils/common';
import { ViewMoreButton } from '@/components/common/form';

const SortBy = { default: 'default', urgent: 'urgent', company: 'company' };

const QuickLinkCreateCVIndex = 9;

export const SpecialJob = ({ specials }) =>
  specials?.length > 0 && (
    <SpecialJobWrapper>
      {specials.map(item => (
        <SpecialJobItem key={item.id} {...item} />
      ))}
    </SpecialJobWrapper>
  );

export const Similar = ({ similars = [] }) => {
  const showSimilar = similars.length > 0;
  if (!showSimilar) return null;

  return (
    <SimilarWrapper>
      <h2 className="panel-title">Có thể bạn đang tìm</h2>

      <SilimarList>
        {similars.map(item => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit={false}
            mobileHasBorder
          />
        ))}
      </SilimarList>
    </SimilarWrapper>
  );
};

const ListingPosting = ({
  classifieds,
  similars,
  specials,
  total,
  onViewMore,
  loading
}) => {
  const [sortBy, setSortBy] = useState(SortBy.default);

  const onChangeSortBy = sortBy => {
    setSortBy(sortBy);
  };

  const top10Classifieds = classifieds.slice(0, QuickLinkCreateCVIndex);
  const restClassifieds = classifieds.slice(QuickLinkCreateCVIndex + 1);

  const nextTotal = total - classifieds.length;

  return (
    <JobContainer>
      <SortByWrapper>
        <span>Lọc tin theo:</span>
        <SortByRadioWrapper>
          <Radio
            id={SortBy.default}
            label="Mặc định"
            value={SortBy.default}
            checked={sortBy === SortBy.default}
            onCheck={onChangeSortBy}
          />
          <Radio
            id={SortBy.urgent}
            label="Tuyển gấp"
            value={SortBy.urgent}
            checked={sortBy === SortBy.urgent}
            onCheck={onChangeSortBy}
          />
          <Radio
            id={SortBy.company}
            label="Tin công ty"
            value={SortBy.company}
            checked={sortBy === SortBy.company}
            onCheck={onChangeSortBy}
          />
        </SortByRadioWrapper>
      </SortByWrapper>

      <SpecialJob specials={specials} />

      <SplitLine heightMobile={8} heightDesktop={8} />

      <JobListWrapper>
        {top10Classifieds.map((item, index) => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit={index < top10Classifieds.length - 1}
          />
        ))}
      </JobListWrapper>

      <QuickLinkCreateCV />

      <JobListWrapper>
        {restClassifieds.map(item => (
          <JobItem
            key={item.id}
            item={item}
            isUrgent={item.is_urgent}
            hasSplit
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

      <Similar similars={similars} />
    </JobContainer>
  );
};

ListingPosting.defaultProps = {
  classifieds: [],
  specials: [],
  similars: []
};

export default ListingPosting;
