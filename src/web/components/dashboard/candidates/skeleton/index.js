import React from 'react';
import {
  AddButtonSkeleton,
  AvatarSkeleton,
  CandidateInfoWrapper,
  ClassifiedWrapper,
  ContentContainer,
  HeaderContainer,
  InfoSkeleton,
  JobTitleSkeleton,
  JobWrapper,
  LocationTimeSkeleton,
  NameSkeleton,
  StatusWrapper,
  TopRow
} from './style';

const DashboardCandidatesSkeleton = () => {
  return (
    <HeaderContainer>
      <CandidateInfoWrapper>
        <AvatarSkeleton />
        <InfoSkeleton>
          <NameSkeleton />
          <LocationTimeSkeleton />
        </InfoSkeleton>
      </CandidateInfoWrapper>

      <ClassifiedWrapper>
        <LocationTimeSkeleton />
      </ClassifiedWrapper>

      <JobWrapper>
        <LocationTimeSkeleton />
      </JobWrapper>

      <StatusWrapper>
        <AddButtonSkeleton />
      </StatusWrapper>
    </HeaderContainer>
  );
};

export default DashboardCandidatesSkeleton;
