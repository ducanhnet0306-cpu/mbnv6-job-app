import { Constant, Resources } from '@/resources';
import {
  BadgeWrapper,
  ButtonWrapper,
  Content,
  ContentProfile,
  JobStatus,
  MissingFieldBadge,
  Profile,
  ProfileBadgeWrapper,
  ProfileInfo,
  ProfileWrapper,
  Tooltip,
  UpdateStatus
} from './style';
import { getCandidateStatus, getMissingFields } from '@/utils/common';
import { Button, ButtonVariant, Switch } from '../../form';
import { useAppContext } from '@/context';
import { ProfileStatus } from '@/components/jobseeker-box/style';
import { UploadAvatarJobseeker } from '../upload-image';
import { useEffect, useRef, useState } from 'react';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { jobseekerServices } from '@/services';
import dynamic from 'next/dynamic';
import { toast } from 'react-toastify';

const PopupWarningStatus = dynamic(() => import('./warning-status'), {
  ssr: false
});

const JobseekerProfile = ({
  jobseeker,
  reloadJobseeker,
  onView,
  onEdit,
  totalApplied
}) => {
  const [openWarning, setOpenWarning] = useState(false);
  const [openTooltip, setOpenTooltip] = useState(true);
  const ref = useRef();

  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;
  const candidateStatus = getCandidateStatus(jobseeker.is_ready, true);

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
    if (e.target.id === 'status' || e.target.closest('#status')) {
      return;
    }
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

  const onChangePublish = e => {
    if (jobseeker.process_state === Constant.reviewStatus.rejected) {
      setOpenWarning(true);
    } else {
      onToggleStatus();
    }
  };

  const handleClickTooltip = () => {
    setOpenTooltip(!openTooltip);
  };

  return (
    <>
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
                      jobseeker.process_state === Constant.reviewStatus.waiting
                    }
                  >
                    <div className="satisfied-wrapper">
                      <ProfileStatus jobseeker={jobseeker} />
                    </div>
                    {isMobile && (
                      <div className="mobile-only">
                        {jobseeker.publish ? (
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
                        )}
                      </div>
                    )}
                  </BadgeWrapper>

                  {isMobile && (
                    <>
                      <UpdateStatus>
                        <div className="flex" id="status">
                          <img
                            src="/icons/24/i-blue.svg"
                            width={20}
                            height={20}
                            alt="note"
                            onClick={handleClickTooltip}
                          />
                          <span>Bạn đang tìm việc?</span>
                        </div>

                        <div className="status-action">
                          <Switch
                            checked={jobseeker.publish || false}
                            isSmall
                            onChange={onChangePublish}
                          />

                          {openTooltip && (
                            <Tooltip ref={ref}>
                              <span className="tooltip">
                                Tắt hồ sơ nếu bạn không còn nhu cầu tìm việc
                              </span>
                            </Tooltip>
                          )}
                        </div>
                      </UpdateStatus>
                    </>
                  )}
                  {!isMobile && (
                    <UpdateStatus>
                      <div className="flex">
                        <img
                          src="/icons/24/i-blue.svg"
                          width={20}
                          height={20}
                          alt="note"
                          onClick={handleClickTooltip}
                        />
                        <span>Bạn đang tìm việc?</span>
                      </div>
                      <div className="status-action">
                        <Switch
                          checked={jobseeker.publish || false}
                          isSmall
                          onChange={onChangePublish}
                        />

                        {openTooltip && (
                          <Tooltip ref={ref}>
                            <span className="tooltip">
                              Tắt hồ sơ nếu bạn không còn nhu cầu tìm việc
                            </span>
                          </Tooltip>
                        )}
                      </div>
                    </UpdateStatus>
                  )}
                </ProfileBadgeWrapper>

                <ButtonWrapper className="pc-only">
                  {jobseeker.publish ? (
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
                  )}

                  <div className="content-button">
                    <div className="button">
                      {!isMobile && (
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
                      )}
                    </div>

                    <div className="button">
                      <Button
                        variant={ButtonVariant.outline}
                        size="small"
                        mobileSize="small"
                        onClick={onClickCard}
                        style={{ position: 'relative' }}
                      >
                        Xem chi tiết hồ sơ
                      </Button>
                    </div>
                  </div>
                </ButtonWrapper>
              </ProfileInfo>
            </Profile>
          </ContentProfile>
        </Content>
      </ProfileWrapper>

      {openWarning && (
        <PopupWarningStatus setOpenWarning={setOpenWarning} onEdit={onEdit} />
      )}
    </>
  );
};

JobseekerProfile.defaultProps = { jobseeker: {} };

export default JobseekerProfile;
