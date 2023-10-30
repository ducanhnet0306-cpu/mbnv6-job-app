import { Resources } from '@/resources';
import {
  ActionWrapper,
  BadgeWrapper,
  Content,
  ContentProfile,
  DateItem,
  DateWrapper,
  Divider,
  GoodCandidate,
  JobStatus,
  MissingFieldBadge,
  Profile,
  ProfileInfo,
  ProfileWrapper,
  UpdateStatus
} from './style';
import {
  getCandidateStatus,
  getMissingFields,
  numberWithDots,
  toVnDate
} from '@/utils/common';
import { Button, ButtonVariant, Switch } from '../../form';
import { jobseekerServices } from '@/services';
import { toast } from 'react-toastify';
import { WarningAddField } from '@/components/listing/jobseeker/style';

const JobseekerProfile = ({ jobseeker, reloadJobseeker, onView, onEdit }) => {
  const candidateStatus = getCandidateStatus(jobseeker.is_ready);
  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;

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

  const missingFieldCount = getMissingFields(jobseeker.missing_fields);

  return (
    <ProfileWrapper onClick={onClickCard}>
      <h3 className="title">Hồ sơ việc làm</h3>

      <Content>
        <ContentProfile>
          <Profile>
            <div className="avatar">
              <img alt="avatar" src={avatar} />
            </div>
            <ProfileInfo>
              <h3 className="name">{jobseeker.full_name}</h3>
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

                {jobseeker.is_satisfied ? (
                  <GoodCandidate>
                    <span className="icon" />
                    <span className="name">Hồ sơ tốt</span>
                  </GoodCandidate>
                ) : (
                  <WarningAddField>
                    <span className="icon" />
                    <span className="name">{`Thêm ${missingFieldCount} mục để đạt hồ sơ tốt`}</span>
                  </WarningAddField>
                )}
              </BadgeWrapper>

              <div className="pc-only">{renderDateRow()}</div>
            </ProfileInfo>
          </Profile>

          <div className="mobile-only">{renderDateRow()}</div>
        </ContentProfile>

        <Divider />

        <ActionWrapper>
          <UpdateStatus>
            <span>Bạn có đang tìm việc không</span>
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
              onClick={onEdit}
              style={{ position: 'relative' }}
            >
              Sửa hồ sơ
              {missingFieldCount && (
                <MissingFieldBadge dataMissing="missing-field">
                  {missingFieldCount}
                </MissingFieldBadge>
              )}
            </Button>
          </div>
        </ActionWrapper>
      </Content>
    </ProfileWrapper>
  );
};

JobseekerProfile.defaultProps = { jobseeker: {} };

export default JobseekerProfile;
