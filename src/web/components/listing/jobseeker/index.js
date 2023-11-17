import { JobseekerBox } from '@/components/jobseeker-box';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

const NoProfile = styled.div`
  display: flex;
  gap: 8px;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--default);
`;

const JobseekerBoxWrapper = styled.div`
  ${device.down.lg`
    padding: 16px;
    background-color: #fff;
  `}
`;

export const Jobseeker = ({
  jobseeker,
  authorized,
  citiesConfig,
  jobConfig
}) => {
  const renderUnauthorized = () => (
    <NoProfile>
      <span>Bạn chưa có hồ sơ - Tạo ngay để tìm việc nhanh nhất</span>
      <img
        alt=""
        src="/icons/personal/arrow-button.svg"
        width={24}
        height={24}
      />
    </NoProfile>
  );

  return (
    <JobseekerBoxWrapper>
      <JobseekerBox
        jobseeker={jobseeker}
        citiesConfig={citiesConfig}
        jobConfig={jobConfig}
        authorized={authorized}
        unauthorizedContent={renderUnauthorized()}
      />
    </JobseekerBoxWrapper>
  );
};
