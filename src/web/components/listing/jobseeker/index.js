import { JobseekerBox } from '@/components/jobseeker-box';
import { Resources } from '@/resources';
import { device } from '@/styles/break-points';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import styled from 'styled-components';

const NoProfile = styled.div`
  font-size: 14px;
  line-height: 150%;
  color: #000000;
`;

const JobseekerBoxWrapper = styled.div`
  ${device.down.lg`
    padding: 16px 12px;
  `}
`;

const CardTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;

  > a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border: 1px solid #084ab9;
    border-style: dashed;
    border-radius: 4px;
    background-color: #ecf6fe;
    padding: 14px 0;

    > span {
      font-weight: 700;
      font-size: 14px;
      line-height: 150%;
      color: #084ab9;
    }
  }
`;

const TitleNoProfile = styled(NoProfile)`
  font-weight: 700;
`;

export const Jobseeker = ({
  jobseeker,
  authorized,
  citiesConfig,
  jobConfig,
  sourceCode = '',
  setOpenLogin,
  setStep,
  setReturnUrl,
  setIsTracking
}) => {
  const router = useRouter();
  const onClickCreateJobseeker = e => {
    e.preventDefault();
    if (!authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(
        `${Resources.pages.createJobseeker}?code=vln_listing&is_reader=true`
      );
      setIsTracking(false);
    } else {
      router.push(
        `${Resources.pages.createJobseeker}?code=vln_listing&is_reader=true`
      );
    }
  };
  const renderNoneJobseeker = () => (
    <CardTitle>
      <TitleNoProfile>Hồ sơ xin việc</TitleNoProfile>
      <Link
        href={`${Resources.pages.createJobseeker}?code=vln_listing&is_reader=true`}
        onClick={onClickCreateJobseeker}
      >
        <img src="/icons/plus-blue.svg" alt="" width={20} height={20} />
        <span>Tạo hồ sơ mới</span>
      </Link>
      <NoProfile>
        Bạn hiện chưa có hồ sơ - Tạo ngay hồ sơ để &ldquo;săn&rdquo; việc xịn
      </NoProfile>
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
        isListing={true}
        sourceCode={sourceCode}
      />
    </JobseekerBoxWrapper>
  );
};
