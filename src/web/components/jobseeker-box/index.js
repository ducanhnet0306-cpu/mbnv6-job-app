import { getCandidatesLocation, numberWithDots } from '@/utils/common';
import {
  BadgeWrapper,
  CardTitle,
  Content,
  GoodCandidate,
  NoProfile,
  Profile,
  Progressbar,
  Row,
  RowItem,
  SatisfiedStatus,
  WarningAddField
} from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';

export const JobseekerBox = ({
  authorized,
  jobseeker,
  jobConfig = {},
  citiesConfig = {},
  unauthorizedContent,
  contentStyle
}) => {
  const router = useRouter();

  const onClickCard = () => {
    const redirect =
      authorized && jobseeker
        ? Resources.pages.jobseeker
        : Resources.pages.createJobseeker;
    router.push(redirect);
  };

  const jobTypes =
    jobseeker?.job_types.map(
      i => jobConfig?.job_types.find(j => j.id === i)?.name || ''
    ) || [];

  const renderHasJobseeker = () => (
    <>
      <CardTitle>
        <h2 className="title">Hồ sơ của tôi</h2>
        <span className="view-button" />
      </CardTitle>

      <SatisfiedStatus jobseeker={jobseeker} />

      <Row>
        <RowItem>
          <img alt="" src="/icons/job-icon-grey.svg" />
          <span className="title">{jobTypes.join(', ')}</span>
        </RowItem>
      </Row>

      <Row>
        <RowItem>
          <img alt="" src="/icons/location-icon-fill.svg" />
          <span className="title">
            {getCandidatesLocation(jobseeker.locations, citiesConfig)}
          </span>
        </RowItem>

        <RowItem>
          <img alt="" src="/icons/eye-fill.svg" />
          <span className="title">
            {numberWithDots(jobseeker.view || 0)} lượt xem
          </span>
        </RowItem>
      </Row>
    </>
  );

  const renderNoJobseeker = () => (
    <>
      <CardTitle>
        <h2 className="title">Hồ sơ của tôi</h2>
        <span className="view-button" />
      </CardTitle>
      <NoProfile>Bạn chưa có hồ sơ - Tạo ngay</NoProfile>
    </>
  );

  const renderContent = () => {
    if (authorized) {
      return jobseeker ? renderHasJobseeker() : renderNoJobseeker();
    }

    return unauthorizedContent;
  };

  return (
    <Content onClick={onClickCard} style={contentStyle}>
      <Profile>{renderContent()}</Profile>
    </Content>
  );
};
