import React from 'react';
import { device } from '@/styles/break-points';
import styled, { keyframes } from 'styled-components';
import {
  BusinessBadge,
  BusinessInfo,
  BusinessItemBadge,
  BusinessItemInfo,
  BusinessItemWrapper,
  BusinessName,
  BusinessSubInfo,
  BusinessWrapper
} from '../listing/style';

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

const LogoSkeleton = styled(SkeletonBase)`
  flex: none;
  width: 80px;
  height: 80px;
  position: relative;

  ${device.down.lg`
    width: 64px;
    height: 64px;
  `}
`;

const ContentSkeleton = styled(SkeletonBase)`
  width: ${props => props.width};
  height: ${props => props.height};
`;

const SkeletonListing = () => {
  return (
    <BusinessWrapper>
      {Array(10)
        .fill(null)
        .map((_, index) => (
          <BusinessItemWrapper key={index}>
            <BusinessItemInfo>
              <LogoSkeleton />
              <BusinessInfo>
                <BusinessName>
                  <ContentSkeleton
                    className="pc-only"
                    width="500px"
                    height="24px"
                  />
                  <ContentSkeleton
                    className="pc-only"
                    width="121px"
                    height="24px"
                  />
                  <ContentSkeleton
                    className="mobile-only"
                    width="100%"
                    height="24px"
                  />
                </BusinessName>
                <BusinessSubInfo className="pc-only">
                  <ContentSkeleton width="500px" height="18px" />
                </BusinessSubInfo>
                <BusinessSubInfo className="pc-only">
                  <ContentSkeleton width="500px" height="18px" />
                </BusinessSubInfo>
              </BusinessInfo>
            </BusinessItemInfo>

            <BusinessSubInfo className="mobile-only">
              <ContentSkeleton width="100%" height="18px" />
            </BusinessSubInfo>
            <BusinessSubInfo className="mobile-only">
              <ContentSkeleton width="100%" height="18px" />
            </BusinessSubInfo>

            <BusinessItemBadge className="pc-only">
              {Array(5)
                .fill(null)
                .map((_, index) => (
                  <ContentSkeleton width="115px" height="26px" key={index} />
                ))}
            </BusinessItemBadge>
            <BusinessItemBadge
              className="mobile-only"
              style={{ flexWrap: 'nowrap' }}
            >
              {Array(3)
                .fill(null)
                .map((_, index) => (
                  <ContentSkeleton width="100%" height="26px" key={index} />
                ))}
            </BusinessItemBadge>
          </BusinessItemWrapper>
        ))}
    </BusinessWrapper>
  );
};

export default SkeletonListing;
