import React from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper
} from '../listing/style';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { SplitLine } from '@/components/common';

const CandidateListingSimilarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;
  width: 420px;

  ${device.down.lg`
    padding: 0;
    gap: 8px;
    border-radius: 0;
    border-left: none;
    border-right: none;
    width: 100%;
  `}
`;

const SimilarTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: #000;

  ${device.down.lg`
    padding: 8px 8px 0;
  `}
`;

const CandidateSimilar = ({
  similar,
  citiesConfig,
  jobConfig,
  openDetail,
  selectedUserId,
  isListingEmpty
}) => {
  return (
    <>
      {similar?.length !== 0 && (
        <CandidateListingSimilarWrapper>
          {!isListingEmpty && (
            <div>
              <SplitLine heightDesktop={0} heightMobile={8} />
              <SimilarTitle>Hồ sơ tương tự</SimilarTitle>
            </div>
          )}
          <CandidateListWrapper>
            <CandidateList>
              {similar?.map(item => (
                <CandidateItem
                  key={item.user_id}
                  item={item}
                  citiesConfig={citiesConfig}
                  jobTypes={jobConfig?.job_types}
                  openDetail={openDetail}
                  selected={selectedUserId === item.user_id}
                />
              ))}
            </CandidateList>
          </CandidateListWrapper>
        </CandidateListingSimilarWrapper>
      )}
    </>
  );
};

export default CandidateSimilar;
