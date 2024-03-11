import React from 'react';
import {
  CandidatesTabsWrapper,
  TitleCandidatesTabs,
  TitleCandidatesTabsWrapper
} from '../style';

const CandidatesSuggestion = ({ citiesConfig }) => {
  return (
    <CandidatesTabsWrapper>
      <TitleCandidatesTabsWrapper>
        <TitleCandidatesTabs className="candidate">
          Ứng viên
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="job-types">
          Ngành nghề
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="info">Kinh nghiệm</TitleCandidatesTabs>
        <TitleCandidatesTabs className="status">
          Trình độ học vấn
        </TitleCandidatesTabs>
      </TitleCandidatesTabsWrapper>
    </CandidatesTabsWrapper>
  );
};

export default CandidatesSuggestion;
