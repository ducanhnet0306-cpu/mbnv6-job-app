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

const SkeletonBase = styled.div`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: 4px;
`;

export const CandidateSkeletonWrapper = styled.div`
  display: flex;
  gap: 24px;
  position: relative;

  ${device.down.lg`
    gap: 8px;
  `}
`;

export const CandidateListSkeletonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 0;
    width: 100%;
  `}
`;

export const CandidateListSkeleton = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    padding: 0;
    flex-direction: column;
    gap: 0;
    margin: 0px 12px 0 12px;
  `}
`;

export const CandidateCardSkeletonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 451px;
  padding: 12px;
  border: solid 1px #dadcdf;
  border-radius: 4px;
  position: relative;
  cursor: pointer;

  ${device.up.lg`
    &.active {
        border: solid 1px var(--default);
        border-left-width: 2px;
    }
    `}

  ${device.down.lg`
    flex-direction: column;
    padding: 8px;
    width: 100%;
    margin: 16px 0 0 0;
`}
`;

export const CandidateCardItemSkeletonWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  flex: 1;
`;

export const AvatarSkeleton = styled(SkeletonBase)`
  flex: none;
  width: 100px;
  height: 100px;
  position: relative;

  ${device.down.lg`
    width: 80px;
    height: 80px;
    img {
      border-radius: 4px;
    }
  `}
`;

export const ContentSkeletonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  overflow: hidden;

  ${device.down.lg`
  gap: 4px;
`}
`;

export const ContentSkeleton = styled(SkeletonBase)`
  width: ${props => props.width};
  height: ${props => props.height};
`;

export const SidebarSkeletonWrapper = styled.div`
  border-radius: 4px;
  border: 1px solid #dadcdf;
  flex: 1;
  position: sticky;
  top: 12px;
  height: fit-content;
`;

export const SidebarContactBlock = styled.div`
  padding: 12px;
  box-shadow: 0px 1px 4px 0px #00000033;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const SidebarContactContent = styled.div`
  display: flex;
  gap: 16px;
`;

export const SidebarContactInfo = styled.div`
  width: calc(100% - 100px - 16px);
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SidebarMainInfo = styled.div`
  padding: 16px 12px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: 564px;
`;
