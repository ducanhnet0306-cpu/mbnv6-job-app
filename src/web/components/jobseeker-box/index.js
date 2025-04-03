import { getCandidatesLocation, numberWithDots } from '@/utils/common';
import {
  AutoApplyJobWrapper,
  AutoApplyTitle,
  CardInfo,
  CardInfoWrapper,
  CardJobTypes,
  CardTitle,
  Content,
  Profile,
  ProfileStatus,
  Row,
  RowItem
} from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { LineHR } from '../common';
import { Switch } from '../common/form';

export const JobseekerBox = ({
  authorized,
  jobseeker = {},
  jobConfig = {},
  citiesConfig = {},
  unauthorizedContent,
  noneJobseekerContent,
  contentStyle,
  isMenu
}) => {
  const router = useRouter();

  console.log('jobseeker', jobseeker);

  const defaultAvatar = '/images/default-avatar.png';
  const avatar = jobseeker?.avatar || defaultAvatar;

  const onClickCard = () => {
    const redirect =
      authorized && jobseeker
        ? Resources.pages.jobseeker
        : Resources.pages.createJobseeker;
    router.push(redirect);
  };

  const jobTypes =
    jobseeker?.job_types.map(
      i => jobConfig?.job_types?.find(j => j.id === i)?.name || ''
    ) || [];

  const renderHasJobseeker = () => (
    <>
      <div onClick={onClickCard} style={{ cursor: 'pointer' }}>
        <CardTitle>
          <div className="title">Hồ sơ xin việc</div>
          <span className="view-button" />
        </CardTitle>

        {/* <ProfileStatus jobseeker={jobseeker} /> */}

        <CardInfoWrapper>
          <img src={avatar} alt="" width={48} height={48} />
          <CardInfo>
            <span className="title">{jobseeker?.full_name}</span>
            <CardJobTypes>
              <img alt="" src="/icons/job-icon-grey.svg" />
              <span className="job-types">{jobTypes.join(', ')}</span>
            </CardJobTypes>
          </CardInfo>
        </CardInfoWrapper>
      </div>

      <AutoApplyJobWrapper>
        <AutoApplyTitle>
          <img src="/icons/24/i-blue.svg" alt="" width={24} height={24} />
          <span>Tự động ứng tuyển</span>
        </AutoApplyTitle>

        <Switch
          checked={false}
          isSmall
          onChange={() => {}}
          isAutoApply={true}
        />
      </AutoApplyJobWrapper>

      {/* <Row>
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
      </Row> */}
    </>
  );

  const renderContent = () => {
    if (authorized) {
      return jobseeker ? renderHasJobseeker() : noneJobseekerContent;
    }

    return unauthorizedContent;
  };

  return (
    <Content style={contentStyle}>
      <Profile>{renderContent()}</Profile>
    </Content>
  );
};
