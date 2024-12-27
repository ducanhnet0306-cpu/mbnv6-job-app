import { device } from '@/styles/break-points';
import { numberWithDots } from '@/utils/common';
import Link from 'next/link';
import styled, { keyframes } from 'styled-components';

export const RecruiterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 auto;
  position: relative;
  background-color: #ffffff;

  ${device.up.lg`
    max-width: 100vw;
  `};

  ${device.down.lg`
    padding: 0 16px;
    border-radius: 0;
  `}
`;

export const RecrutierListWrapper = styled.div`
  margin: 40px 0;
  display: flex;
  flex-direction: column;
  gap: 24px;

  ${device.down.md`
    margin: 24px 0;
  `}
`;

export const Divider = styled.div`
  height: 1px;
  background-color: #ecedef;
`;

export const RecruiterTitle = styled.div`
  .title {
    font-size: 32px;
    font-weight: 700;
    line-height: 37px;
    text-align: left;
    color: #043c9a;

    ${device.down.md`
      font-size: 18px;
      line-height: 27px;
    `}
  }
`;

export const RecruiterList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 170px));

  gap: 24px;
  width: 100%;

  ${device.up.lg`
    grid-auto-flow: column;
  `}
`;

const RecruiterItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 169px;
  height: 198px;
  border: 1px solid #ecedef;
  border-radius: 8px;
  align-items: center;
  position: relative;
  overflow: hidden;

  a::after {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: 5;
  }

  ${device.down.md`
    width: 140px;
    height: 172px;
  `}

  > img.bg-cover {
    position: absolute;
    height: 100%;
    width: 100%;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    color: transparent;

    opacity: 0.4;
    z-index: 1;
    object-fit: cover;
  }
`;

const Avatar = styled.img`
  width: 80px;
  height: 80px;

  ${device.down.md`
    width: 60px;
    height: 60px;
  `}
`;

const RecruiterName = styled.span`
  font-size: 12px;
  line-height: 18px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const RecruiterItemName = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  z-index: 2;
`;

const RecruiterItemJobs = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  background: linear-gradient(180deg, rgba(251, 251, 253, 0) 0%, #f4f3f6 100%);
  width: 100%;
  justify-content: center;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
  padding-bottom: 12px;
  z-index: 2;
`;

export const RecruiterItem = item => (
  <RecruiterItemWrapper>
    <img className="bg-cover" src="/images/bg-org-card.png" alt="" />
    <RecruiterItemName>
      <Avatar
        className="avatar"
        src={item.logo || '/icons/default-logo-org.svg'}
        alt={item.name}
      />

      <RecruiterName>{item.name}</RecruiterName>
    </RecruiterItemName>

    <RecruiterItemJobs>
      <Link href={`/doanh-nghiep/${item.tax_code}?org_id=${item.id}`}>
        <RecruiterName>{numberWithDots(item.jobs)} công việc</RecruiterName>
      </Link>
      <img
        src="/icons/16/chevron-right.svg"
        width={16}
        height={16}
        alt="avatar"
      />
    </RecruiterItemJobs>
  </RecruiterItemWrapper>
);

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
  border-radius: 8px;
`;

export const LoadingCard = styled(SkeletonBase)`
  width: 169px !important;
  display: block !important;
  height: 198px;
  border: 1px solid #ecedef;
  border-radius: 8px;

  ${device.down.md`
    width: 140px;
    height: 172px;
  `}
`;

export const LoadingWrapper = styled.div`
  display: flex !important;
  gap: 24px;

  ${device.down.md`
    gap: 16px;
  `}
`;
