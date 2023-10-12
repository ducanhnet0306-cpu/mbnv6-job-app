import React from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateListingWrapper,
  TitleCandidate,
  TotalView
} from './style';
import { ViewMoreButton } from '@/components/common/form';
import { numberWithDots } from '@/utils/common';

const CandidateListing = ({
  items,
  total,
  citiesConfig,
  jobConfig,
  totalView,
  onViewMore,
  title
}) => {
  const nextTotal = total - items?.length;
  return (
    <CandidateListingWrapper>
      <CandidateListWrapper>
        <TotalView>
          <img src="/icons/view-icon.svg" height={20} width={20} />
          <div>
            Bạn còn <span>{totalView} lượt </span>xem hồ sơ
          </div>
        </TotalView>
        {title && <TitleCandidate>{title}</TitleCandidate>}

        <CandidateList>
          {items?.map(item => (
            <CandidateItem
              key={item.user_id}
              item={item}
              citiesConfig={citiesConfig}
              jobTypes={jobConfig?.job_types}
            />
          ))}
        </CandidateList>
      </CandidateListWrapper>

      {nextTotal > 0 && (
        <ViewMoreButton onClick={onViewMore}>
          {`Xem thêm ${numberWithDots(nextTotal)} hồ sơ`}
          <img src="/icons/arrow-right-green.svg" />
        </ViewMoreButton>
      )}
    </CandidateListingWrapper>
  );
};

export default CandidateListing;
