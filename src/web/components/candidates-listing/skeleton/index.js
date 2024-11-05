import React from 'react';
import {
  AvatarSkeleton,
  CandidateCardItemSkeletonWrapper,
  CandidateCardSkeletonWrapper,
  CandidateListSkeleton,
  CandidateListSkeletonWrapper,
  CandidateSkeletonWrapper,
  ContentSkeleton,
  ContentSkeletonWrapper,
  SidebarContactBlock,
  SidebarContactContent,
  SidebarContactInfo,
  SidebarMainInfo,
  SidebarSkeletonWrapper
} from './style';

const CandidatesSkeleton = () => {
  return (
    <CandidateSkeletonWrapper>
      <CandidateListSkeletonWrapper>
        {Array(5)
          .fill(null)
          .map((_, index) => (
            <CandidateListSkeleton key={index}>
              <CandidateCardSkeletonWrapper>
                <CandidateCardItemSkeletonWrapper>
                  <AvatarSkeleton />
                  <ContentSkeletonWrapper>
                    <ContentSkeleton width="100%" height="20px" />
                    <ContentSkeleton width="100%" height="20px" />
                    <ContentSkeleton width="100%" height="20px" />
                    <ContentSkeleton width="100%" height="20px" />
                  </ContentSkeletonWrapper>
                </CandidateCardItemSkeletonWrapper>

                <ContentSkeleton width="100%" height="20px" />
              </CandidateCardSkeletonWrapper>
            </CandidateListSkeleton>
          ))}
      </CandidateListSkeletonWrapper>
      <SidebarSkeletonWrapper className="pc-only">
        <SidebarContactBlock>
          <SidebarContactContent>
            <AvatarSkeleton />
            <SidebarContactInfo>
              <ContentSkeleton width="100%" height="20px" />
              <ContentSkeleton width="100%" height="20px" />
              <ContentSkeleton width="100%" height="20px" />
              <ContentSkeleton width="100%" height="40px" />
            </SidebarContactInfo>
          </SidebarContactContent>
        </SidebarContactBlock>

        <SidebarMainInfo>
          {Array(10)
            .fill(null)
            .map((_, index) => (
              <ContentSkeleton width="100%" height="40px" key={index} />
            ))}
        </SidebarMainInfo>
      </SidebarSkeletonWrapper>
    </CandidateSkeletonWrapper>
  );
};

export default CandidatesSkeleton;
