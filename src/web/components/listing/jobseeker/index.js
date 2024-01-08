import { JobseekerBox } from '@/components/jobseeker-box';
import { device } from '@/styles/break-points';
import styled from 'styled-components';

const NoProfile = styled.div`
  display: flex;
  gap: 8px;
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
  color: var(--default);
`;

const JobseekerBoxWrapper = styled.div`
  ${device.down.lg`
    padding: 16px 12px;
    background-color: #fff;
  `}
`;

const CardTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;

  .view-button {
    flex: none;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: url('/icons/personal/arrow-button.svg') center no-repeat;
  }
`;

export const Jobseeker = ({
  jobseeker,
  authorized,
  citiesConfig,
  jobConfig
}) => {
  const renderNoneJobseeker = () => (
    <CardTitle>
      <NoProfile>Bạn chưa có hồ sơ - Tạo ngay để tìm việc nhanh nhất</NoProfile>
      <span className="view-button" />
    </CardTitle>
  );

  return (
    <JobseekerBoxWrapper>
      <JobseekerBox
        jobseeker={jobseeker}
        citiesConfig={citiesConfig}
        jobConfig={jobConfig}
        authorized={authorized}
        unauthorizedContent={renderNoneJobseeker()}
        noneJobseekerContent={renderNoneJobseeker()}
      />
    </JobseekerBoxWrapper>
  );
};
