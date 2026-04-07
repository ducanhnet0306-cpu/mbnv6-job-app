import { device } from '@/styles/break-points';
import styled, { keyframes } from 'styled-components';

export const LineVertical = styled.div`
  width: 1px;
  background: #d9d9d9;
  border-radius: 1px;

  ${device.down.md`
    display: none;
  `}
`;

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

export const Card = styled.div`
  padding: 16px;
  border: 1px solid #ecedef;
  border-radius: 4px;
  background-color: #ffffff;
  display: flex;
  gap: 32px;
  width: 100%;

  .title {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    margin-bottom: 2;
  }

  ${device.down.md`
    flex-direction: column;
    gap: 16px;
    border: none;
    box-shadow: 0px 1px 8px 0px #0000001f;
  `}
`;

const SkeletonBase = styled.div`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
`;

export const TitleSkeleton = styled(SkeletonBase)`
  height: 24px;
  width: 30%;
  margin-bottom: 12px;
  border-radius: 4px;
`;

export const LocationSkeleton = styled(SkeletonBase)`
  height: 16px;
  margin-bottom: 8px;
  border-radius: 4px;
`;

export const IdSkeleton = styled(SkeletonBase)`
  height: 14px;
  margin-bottom: 16px;
  border-radius: 4px;
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
`;

export const ButtonSkeleton = styled(SkeletonBase)`
  height: 36px;
  border-radius: 4px;
`;

export const StatsSkeleton = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  background: #f8f8f8;
  border-radius: 4px;
  width: 40%;

  .item {
    display: flex;
    gap: 8px;
  }

  ${device.down.md`
    background: none;
    width: 100%;
    padding: 0px;
  `}
`;

export const StatItem = styled(SkeletonBase)`
  width: 100%;
  height: 40px;
  border-radius: 4px;
`;

export const InfoSkeleton = styled.div`
  width: 60%;

  ${device.down.md`
    width: 100%;
  `}
`;

export const PositionSkeleton = styled(SkeletonBase)`
  width: 100%;
  height: 64px;
  border-radius: 4px;
  margin-bottom: 8px;
`;
