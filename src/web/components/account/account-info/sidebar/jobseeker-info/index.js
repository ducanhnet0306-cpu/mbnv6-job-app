import { getCandidateStatus, numberWithDots, toVnDate } from '@/utils/common';
import {
  ActionWrapper,
  BadgeWrapper,
  ProfileWrapper,
  ContentProfile,
  DateItem,
  DateWrapper,
  Divider,
  GoodCandidate,
  JobStatus,
  Profile,
  ProfileInfo,
  UpdateStatus,
  Content,
  NoProfile
} from './style';
import { jobseekerServices } from '@/services';
import { Resources } from '@/resources';
import { Button, ButtonVariant, Switch } from '@/components/common/form';

export const JobseekerProfile = ({
  jobseeker = {},
  reloadJobseeker,
  onView
}) => {
  const candidateStatus = getCandidateStatus(jobseeker.is_ready);
  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;
  console.log(jobseeker);
  const onToggleStatus = async () => {
    const resp = await jobseekerServices.changeStatus({
      user_id: jobseeker.user_id,
      publish: !jobseeker.publish
    });
    if (resp.success) {
      reloadJobseeker();
      toast.success(resp.data.message);
    } else {
      toast.error(resp.error.message);
    }
  };

  const onClickCard = e => {
    const notTriggerViewTypes = ['checkbox', 'button'];
    if (notTriggerViewTypes.includes(e.target.type) === false) {
      onView();
    }
  };

  const renderDateRow = () => (
    <DateWrapper>
      <DateItem className="updated">
        <span className="icon" />
        <span className="title">{toVnDate(jobseeker.updated)}</span>
      </DateItem>
      <DateItem className="view">
        <span className="icon" />
        <span className="title">{numberWithDots(jobseeker.view || 0)}</span>
      </DateItem>
    </DateWrapper>
  );

  const renderNoJobseeker = () => (
    <ContentProfile>
      <Profile>
        <div className="avatar">
          <img alt="avatar" src={avatar} />
        </div>

        <NoProfile>
          Bạn chưa có hồ sơ - Tạo ngay để tìm việc nhanh nhất
        </NoProfile>
      </Profile>
    </ContentProfile>
  );
  const renderHasJobseeker = () => (
    <>
      <ContentProfile>
        <Profile>
          <div className="avatar">
            <img alt="avatar" src={avatar} />
          </div>
          <ProfileInfo>
            <h3 className="full-name">{jobseeker.full_name}</h3>
            <BadgeWrapper>
              {jobseeker?.is_ready && (
                <JobStatus
                  icon={candidateStatus.icon}
                  color={candidateStatus.color}
                >
                  <span className="icon" />
                  <span className="name">{candidateStatus.name}</span>
                </JobStatus>
              )}

              {jobseeker.is_satisfied && (
                <GoodCandidate>
                  <span className="icon" />
                  <span className="name">Hồ sơ tốt</span>
                </GoodCandidate>
              )}
            </BadgeWrapper>
          </ProfileInfo>
        </Profile>

        <div>{renderDateRow()}</div>
      </ContentProfile>

      <Divider />

      <ActionWrapper>
        <UpdateStatus>
          <span>Bạn đang tìm việc?</span>
          <Switch
            checked={jobseeker.publish || false}
            isSmall
            onChange={onToggleStatus}
          />
        </UpdateStatus>

        <div className="button">
          <Button
            variant={ButtonVariant.solidBlue}
            desktopSize="small"
            mobileSize="small"
            onClick={onView}
          >
            Sửa hồ sơ
          </Button>
        </div>
      </ActionWrapper>
    </>
  );

  const renderProfileContent = () => {
    if (Object.keys(jobseeker).length === 0) {
      return renderNoJobseeker();
    }
    return renderHasJobseeker();
  };

  return (
    <ProfileWrapper>
      <Content onClick={onClickCard}>{renderProfileContent()}</Content>
    </ProfileWrapper>
  );
};
