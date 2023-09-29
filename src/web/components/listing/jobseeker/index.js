import { getCandidateStatus, numberWithDots, toVnDate } from '@/utils/common';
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
  Profile,
  ProfileInfo,
  UpdateStatus
} from './style';
import { Resources } from '@/resources';
import { Button, ButtonVariant, Switch } from '@/components/common/form';
import { jobseekerServices } from '@/services';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';

export const JobseekerBox = ({ jobseeker, reloadJobseeker }) => {
  const router = useRouter();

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

  const onEdit = () => {
    router.push(Resources.pages.jobseeker);
  };

  return (
    <Content>
      <ContentProfile>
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
            </BadgeWrapper>

            <BadgeWrapper>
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

        <Button
          variant={ButtonVariant.solidBlue}
          // desktopSize="small"
          mobileSize="small"
          onClick={onEdit}
        >
          Sửa hồ sơ
        </Button>
      </ActionWrapper>
    </Content>
  );
};
