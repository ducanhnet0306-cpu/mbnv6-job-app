import React, { useState } from 'react';
import {
  CandidatesListMobile,
  CandidatesListPC,
  CandidatesTabsWrapper,
  TitleCandidatesTabs,
  TitleCandidatesTabsWrapper
} from '../style';
import { useAppContext } from '@/context';

const CandidatesApplied = ({ citiesConfig, jobConfig, data }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  return (
    <CandidatesTabsWrapper>
      <TitleCandidatesTabsWrapper>
        <TitleCandidatesTabs className="candidate">
          Ứng viên
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="job-types">
          Ngành nghề
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="info">
          Thông tin liên hệ
        </TitleCandidatesTabs>
        <TitleCandidatesTabs className="status">Trạng thái</TitleCandidatesTabs>
      </TitleCandidatesTabsWrapper>

      {data &&
        data.map(item => (
          <>
            {isMobile ? (
              <CandidatesListMobile
                item={item}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
              />
            ) : (
              <CandidatesListPC
                item={item}
                citiesConfig={citiesConfig}
                jobConfig={jobConfig}
              />
            )}
          </>
        ))}
    </CandidatesTabsWrapper>
  );
};

export default CandidatesApplied;
