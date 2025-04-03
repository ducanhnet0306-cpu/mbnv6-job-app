import { Constant, Resources } from '@/resources';
import {
  BadgeWrapper,
  ButtonWrapper,
  Content,
  ContentProfile,
  MissingFieldBadge,
  Profile,
  ProfileBadgeWrapper,
  ProfileInfo,
  ProfileWrapper
} from './style';
import { getMissingFields } from '@/utils/common';
import { Button, ButtonVariant, Switch } from '../../form';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { useAppContext } from '@/context';
import { ProfileStatus } from '@/components/jobseeker-box/style';
import { UploadAvatarJobseeker } from '../upload-image';
import { useEffect, useRef, useState } from 'react';
import { useOnClickOutside } from '@/hooks/use-click-outside';

const JobseekerProfile = ({
  jobseeker,
  reloadJobseeker,
  onView,
  onEdit,
  totalApplied
}) => {
  const [openTooltip, setOpenTooltip] = useState(true);
  const ref = useRef();

  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  useOnClickOutside(ref, () => {
    if (openTooltip) {
      setOpenTooltip(false);
    }
  });

  useEffect(() => {
    if (jobseeker && !jobseeker.publish) {
      setOpenTooltip(false);
    }
  }, [jobseeker.publish]);

  const onClickCard = (e, isClickCard = false) => {
    const notTriggerViewTypes = ['checkbox'];
    if (notTriggerViewTypes.includes(e.target.type) === false) {
      if (isClickCard) {
        if (isMobile) {
          onView();
        }
      } else {
        onView();
      }
    }
  };

  const missingFieldCount = getMissingFields(jobseeker.missing_fields);

  return (
    <ProfileWrapper>
      <Content>
        <ContentProfile onClick={e => onClickCard(e, true)}>
          <Profile>
            <UploadAvatarJobseeker
              fileUrl={avatar}
              reloadJobseeker={reloadJobseeker}
              jobseeker={jobseeker}
            />
            <ProfileInfo>
              <ProfileBadgeWrapper>
                <h3 className="full-name">{jobseeker.full_name}</h3>
                <BadgeWrapper
                  hasProgressBar={
                    !jobseeker.is_satisfied &&
                    jobseeker.process_state === Constant.reviewStatus.waiting
                  }
                  isShowStatus={
                    jobseeker.process_state === Constant.reviewStatus.waiting &&
                    jobseeker.is_satisfied
                  }
                >
                  <div className="satisfied-wrapper">
                    <ProfileStatus jobseeker={jobseeker} />
                  </div>

                  {/* {jobseeker.publish ? (
                    <JobStatus
                      icon={candidateStatus.icon}
                      color={candidateStatus.color}
                    >
                      <span className="icon" />
                      <span className="name">{candidateStatus.name}</span>
                    </JobStatus>
                  ) : (
                    <JobStatus
                      icon="/icons/candidate-not-publish.svg"
                      color="#BF1D28"
                    >
                      <span className="icon" />
                      <span className="name">Chưa muốn tìm việc</span>
                    </JobStatus>
                  )} */}
                </BadgeWrapper>
              </ProfileBadgeWrapper>

              <ButtonWrapper className="pc-only">
                <div className="button">
                  <Button
                    variant={ButtonVariant.solidBlue}
                    size="small"
                    mobileSize="small"
                    onClick={onClickCard}
                    style={{ position: 'relative' }}
                  >
                    Xem chi tiết hồ sơ
                  </Button>
                </div>

                <div className="button">
                  <Button
                    variant={ButtonVariant.solidBlue}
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
              </ButtonWrapper>
            </ProfileInfo>
          </Profile>
        </ContentProfile>
      </Content>
    </ProfileWrapper>
  );
};

JobseekerProfile.defaultProps = { jobseeker: {} };

export default JobseekerProfile;
