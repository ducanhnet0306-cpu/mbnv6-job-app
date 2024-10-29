import { device } from '@/styles/break-points';
import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

export const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 16px 24px 16px;
  width: 100%;
  border-bottom: 1px solid #ecedef;
  border-left: 1px solid #ecedef;
  border-right: 1px solid #ecedef;
`;

const SkeletonBase = styled.div`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: 4px;
`;

export const AvatarSkeleton = styled(SkeletonBase)`
  width: 80px;
  height: 80px;
  border-radius: 4px;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const NameSkeleton = styled(SkeletonBase)`
  width: 60px;
  height: 16px;
`;

export const LocationTimeSkeleton = styled(SkeletonBase)`
  width: 180px;
  height: 14px;
`;

export const JobTitleSkeleton = styled(SkeletonBase)`
  width: 240px;
  height: 14px;
`;

export const AddButtonSkeleton = styled(SkeletonBase)`
  width: 100px;
  height: 32px;
`;

export const CandidateInfoWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 320px;
  flex: none;

  ${device.down.lg`
    width: 100%;
  `}
`;

export const InfoSkeleton = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ClassifiedWrapper = styled.div`
  display: flex;
  gap: 4px;
  width: 100%;
  max-width: 257px;

  ${device.down.md`
    width: 100%;
    max-width: 100%;
  `}
`;

export const JobWrapper = styled.div`
  display: flex;
  gap: 4px;
  width: 100%;
  max-width: 257px;

  ${device.down.md`
    max-width: 100%;
    width: 100%;
  `}
`;

export const StatusWrapper = styled.div`
  width: 100%;
  max-width: 132px;
`;
