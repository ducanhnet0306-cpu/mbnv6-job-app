import {
  getCandidatesLocation,
  isSandbox,
  numberWithDots
} from '@/utils/common';
import {
  CardTitle,
  Content,
  Profile,
  ProfileStatus,
  Row,
  RowItem
} from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';

export const JobseekerBox = ({
  authorized,
  jobseeker,
  jobConfig = {},
  citiesConfig = {},
  unauthorizedContent,
  noneJobseekerContent,
  contentStyle,
  isMenu
}) => {
  const router = useRouter();

  const onClickCard = () => {
    if (isSandbox) {
      if (authorized) {
        const redirect =
          authorized && jobseeker
            ? Resources.pages.jobseeker
            : Resources.pages.createJobseeker;
        router.push(redirect);
      } else {
        router.push(Resources.mbnPages.login(Resources.pages.createJobseeker));
      }
    } else {
      const redirect =
        authorized && jobseeker
          ? Resources.pages.jobseeker
          : Resources.pages.createJobseeker;
      router.push(redirect);
    }
  };

  const jobTypes =
    jobseeker?.job_types.map(
      i => jobConfig?.job_types?.find(j => j.id === i)?.name || ''
    ) || [];

  const renderHasJobseeker = () => (
    <>
      <CardTitle>
        <div className="title">
          {isMenu ? `${jobseeker.full_name}` : 'Hồ sơ của tôi'}
        </div>
        <span className="view-button" />
      </CardTitle>

      <ProfileStatus jobseeker={jobseeker} />

      <Row>
        <RowItem>
          <img alt="" src="/icons/job-icon-grey.svg" />
          <span className="title">{jobTypes.join(', ')}</span>
        </RowItem>
      </Row>

      <Row>
        <RowItem>
          <img
            alt=""
            src="/icons/location-icon-fill.svg"
            width={16}
            height={16}
          />
          <span className="title">
            {getCandidatesLocation(jobseeker.locations, citiesConfig)}
          </span>
        </RowItem>

        <RowItem>
          <img alt="" src="/icons/eye-fill.svg" width={16} height={16} />
          <span className="title">
            {numberWithDots(jobseeker.view || 0)} lượt xem
          </span>
        </RowItem>
      </Row>
    </>
  );

  const renderContent = () => {
    if (authorized) {
      return jobseeker ? renderHasJobseeker() : noneJobseekerContent;
    }

    return unauthorizedContent;
  };

  return (
    <Content onClick={onClickCard} style={contentStyle}>
      <Profile>{renderContent()}</Profile>
    </Content>
  );
};
