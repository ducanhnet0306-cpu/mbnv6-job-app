import React from 'react';
import {
  CandidateItem,
  CandidateList,
  CandidateListWrapper
} from '../listing/style';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { SplitLine } from '@/components/common';
import { CardSizeDetail } from '../listing/card-size-detail';

const CandidateListingSimilarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: #fff;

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
  font-size: 18px;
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
  isListingEmpty,
  isOpenDetail,
  linkToPageDetail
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
              {similar?.map(item => {
                if (isOpenDetail) {
                  return (
                    <CardSizeDetail
                      key={item.user_id}
                      item={item}
                      citiesConfig={citiesConfig}
                      jobConfig={jobConfig}
                      openDetail={openDetail}
                      selected={selectedUserId === item.user_id}
                    />
                  );
                }
                return (
                  <CandidateItem
                    key={item.user_id}
                    item={item}
                    citiesConfig={citiesConfig}
                    jobConfig={jobConfig}
                    openDetail={openDetail}
                    selected={selectedUserId === item.user_id}
                    linkToPageDetail={linkToPageDetail}
                  />
                );
              })}
            </CandidateList>
          </CandidateListWrapper>
        </CandidateListingSimilarWrapper>
      )}
    </>
  );
};

export default CandidateSimilar;
