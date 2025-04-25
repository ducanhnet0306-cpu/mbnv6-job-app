import { Constant, Resources } from '@/resources';
import {
  ActionWrapper,
  BadgeWrapper,
  ButtonWrapper,
  Content,
  ContentProfile,
  Divider,
  JobStatus,
  MissingFieldBadge,
  Profile,
  ProfileBadgeWrapper,
  ProfileInfo,
  ProfileWrapper,
  SubInfo,
  SubInfoWrapper,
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
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import { useAppContext } from '@/context';
import { ProfileStatus } from '@/components/jobseeker-box/style';
import { UploadAvatarJobseeker } from '../upload-image';
import { useEffect, useRef, useState } from 'react';
import Popup, { PopupType } from '../../popup';
import { useOnClickOutside } from '@/hooks/use-click-outside';

const Tooltip = styled.div`
  position: absolute;
  width: 177px;
  height: auto;
  padding: 6px;
  border-radius: 2px;
  background-color: #454749;
  text-align: center;
  bottom: 70px;
  left: -8px;

  span {
    font-family: Arial;
    font-size: 12px;
    font-weight: 400;
    line-height: 14px;
    color: #ffffff;
  }

  &::before {
    content: ' ';
    left: 20px;
    border: solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    border-width: 8px;
    margin-left: calc(9px * -1);
    top: 100%;
    border-top-color: var(--cement-darker);
  }

  ${device.down.md`
    bottom: 32px;
  `}
`;

const WarningWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 48px 16px 24px;
  position: relative;

  .close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 24px;
    height: 24px;
    background: url('/icons/x-button.svg') center no-repeat;
  }

  p {
    text-align: center;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000;
  }
`;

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

  const candidateStatus = getCandidateStatus(jobseeker.is_ready, true);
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

  const onChangePublish = e => {
    if (
      jobseeker.process_state === Constant.reviewStatus.waiting ||
      jobseeker.process_state === Constant.reviewStatus.rejected
    ) {
      setOpenWarning(true);
    } else {
      onToggleStatus();
    }
  };

  const handleClickTooltip = () => {
    setOpenTooltip(!openTooltip);
  };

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
                </BadgeWrapper>
              </ProfileBadgeWrapper>

              {!isMobile && (
                <UpdateStatus>
                  <div className="flex">
                    <img
                      src="/icons/note-icon.svg"
                      width={20}
                      height={20}
                      alt="note"
                      onClick={handleClickTooltip}
                    />
                    <span>Bạn đang tìm việc?</span>
                  </div>
                  <Switch
                    checked={jobseeker.publish || false}
                    isSmall
                    onChange={onChangePublish}
                    isAutoApply={true}
                  />

                  {openTooltip && (
                    <Tooltip ref={ref}>
                      <span>Tắt hồ sơ nếu bạn không còn nhu cầu tìm việc</span>
                    </Tooltip>
                  )}
                </UpdateStatus>
              )}
            </ProfileInfo>
          </Profile>
        </ContentProfile>

        <ActionWrapper>
          <SubInfoWrapper onClick={e => onClickCard(e, true)}>
            <SubInfo>
              <p className="title">Ngày cập nhật</p>
              <p className="content">{toVnDate(jobseeker.updated)}</p>
            </SubInfo>

            <SubInfo>
              <p className="title">Lượt xem hồ sơ</p>
              <p className="content">{numberWithDots(jobseeker.view || 0)}</p>
            </SubInfo>

            <SubInfo>
              <p className="title">
                {isMobile ? 'Lượt ứng tuyển' : 'Số tin đã ứng tuyển'}
              </p>
              <p className="content">{totalApplied}</p>
            </SubInfo>
          </SubInfoWrapper>

          {isMobile && <Divider />}

          <ButtonWrapper>
            {!isMobile ? (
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
            ) : (
              <UpdateStatus>
                <div className="flex">
                  <img
                    src="/icons/note-icon.svg"
                    width={20}
                    height={20}
                    alt="note"
                    onClick={handleClickTooltip}
                  />
                  <span>Bạn đang tìm việc?</span>
                </div>
                <Switch
                  checked={jobseeker.publish || false}
                  isSmall
                  onChange={onChangePublish}
                />

                {openTooltip && (
                  <Tooltip ref={ref}>
                    <span>Tắt hồ sơ nếu bạn không còn nhu cầu tìm việc</span>
                  </Tooltip>
                )}
              </UpdateStatus>
            )}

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
        </ActionWrapper>
      </Content>

      {openWarning && (
        <Popup
          type={PopupType.center}
          open
          width="344px"
          closeWhenClickOutside
          onClose={() => setOpenWarning(false)}
          body={
            <WarningWrapper>
              <button
                className="close-btn"
                onClick={() => setOpenWarning(false)}
              />
              <p>Không thể bật trạng thái tìm việc khi hồ sơ chưa được duyệt</p>
              <Button
                variant={ButtonVariant.solidBlue}
                onClick={() => {
                  setOpenWarning(false);
                  onEdit();
                }}
              >
                Sửa hồ sơ
              </Button>
            </WarningWrapper>
          }
        />
      )}
    </ProfileWrapper>
  );
};

JobseekerProfile.defaultProps = { jobseeker: {} };

export default JobseekerProfile;
