import { Resources } from '@/resources';
import {
  BadgeWrapper,
  Content,
  DateItem,
  DateWrapper,
  Divider,
  GoodCandidate,
  JobStatus,
  Profile,
  ProfileInfo,
  ProfileWrapper
} from './style';
import {
  getCandidateStatus,
  numberOnly,
  numberWithDots,
  toVnDate
} from '@/utils/common';

const JobseekerProfile = ({ jobseeker }) => {
  const candidateStatus = getCandidateStatus(jobseeker.is_ready);
  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;

  return (
    <ProfileWrapper>
      <h3 className="title">Hồ sơ việc làm</h3>

      <Content>
        <Profile>
          <img alt="avatar" src={avatar} />
          <ProfileInfo>
            <h3 className="name">{jobseeker.full_name}</h3>
            <BadgeWrapper>
              <JobStatus
                icon={candidateStatus.icon}
                color={candidateStatus.color}
              >
                <span className="icon" />
                <span className="name">{candidateStatus.name}</span>
              </JobStatus>

              <GoodCandidate>
                <span className="icon" />
                <span className="name">Hồ sơ tốt</span>
              </GoodCandidate>
            </BadgeWrapper>

            <DateWrapper>
              <DateItem className="updated">
                <span className="icon" />
                <span className="title">{toVnDate(jobseeker.updated)}</span>
              </DateItem>
              <DateItem className="view">
                <span className="icon" />
                <span className="title">
                  {numberWithDots(jobseeker.view || 0)}
                </span>
              </DateItem>
            </DateWrapper>
          </ProfileInfo>
        </Profile>
        <Divider />
      </Content>
    </ProfileWrapper>
  );
};

JobseekerProfile.defaultProps = { jobseeker: {} };

export default JobseekerProfile;
