import React from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper,
  CandidateTotalView,
  TitleCandidate
} from '../listing/style';
import styled from 'styled-components';
import { device } from '@/styles/break-points';

const CandidateListingSimilarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 16px 0 24px 0;
  background-color: #fff;
  margin-bottom: 32px;

  ${device.down.lg`
    padding: 0;
    padding-bottom: 24px;
    gap: 16px;
    border-radius: 0;
    border-left: none;
    border-right: none;
  `}
`;

const CandidateSimilar = ({
  similar,
  citiesConfig,
  jobConfig,
  totalView,
  title,
  isEmpty,
  onBuyView,
  authorized,
  openDetail
}) => {
  return (
    <>
      {similar?.length !== 0 && (
        <CandidateListingSimilarWrapper>
          {isEmpty && authorized && (
            <CandidateTotalView onBuyView={onBuyView} totalView={totalView} />
          )}
          <TitleCandidate>{title}</TitleCandidate>
          <CandidateListWrapper>
            <CandidateList>
              {similar?.map(item => (
                <CandidateItem
                  key={item.user_id}
                  item={item}
                  citiesConfig={citiesConfig}
                  jobTypes={jobConfig?.job_types}
                  openDetail={openDetail}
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
