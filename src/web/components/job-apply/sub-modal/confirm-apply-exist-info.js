import styled from 'styled-components';
import { device } from 'styles/break-points';
import { Resources } from 'resources';
import { CloseIcon } from '../style';
import {
  getCandidateStatus,
  getCandidatesLocation,
  toVnDate
} from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import Modal from '@/components/common/modal';
import { GoodCandidate } from '@/components/common/jobseeker/profile/style';
import { SatisfiedStatus } from '@/components/jobseeker-box/style';

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 16px 16px 24px 16px;

  p {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
  }
`;

const ConfirmQuitContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0px 16px 24px 16px;

  p {
    text-align: center;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 16px 16px 16px;
`;

const CandidateWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  box-shadow: 0px 1px 4px 0px #00000033;
`;

const TopColumn = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  img.avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
  }
`;

const CandidateInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: calc(100% - 80px);
  overflow: hidden;

  .full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;

    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }
`;

const BottomInfo = styled.div`
  display: flex;
  gap: 24px;
`;

const BottomItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  white-space: nowrap;

  span {
    color: var(--gray70);
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const Status = styled.div`
  display: flex;
  gap: 2px;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    color: ${props => props.color};
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
  }
`;

const EditBadge = styled.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: #bf1d28;
  color: #fff;
  font-size: 10px;
  font-weight: 400;
  line-height: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ConfirmApplyExistInfoModal = ({
  onClose,
  onApplyJob,
  onOpenEditInfo,
  jobseeker,
  openApplyExistInfo,
  citiesConfig = {},
  jobConfig
}) => {
  const onApplyExistInfo = () => {
    onApplyJob(jobseeker);
    onClose();
  };

  const avatar = jobseeker?.avatar || Resources.images.defaultAvatar;
  const candidateStatus = getCandidateStatus(jobseeker.is_ready, true);

  const missing_fields = jobseeker.missing_fields;
  let missingFieldCount = null;
  if (missing_fields) {
    missingFieldCount =
      missing_fields >= 10 ? '' + missing_fields : '0' + missing_fields;
  }

  const jobTypes =
    jobseeker?.job_types.map(
      i => jobConfig?.job_types.find(j => j.id === i)?.name || ''
    ) || [];

  return (
    <>
      <Modal
        isActive={openApplyExistInfo}
        setActive={onClose}
        mobileFull={false}
        cssBody={`
          ${device.up.sm`
            max-width: 400px;
          `}
        `}
        alignCenter={true}
        closeWhenClickOutside={false}
        renderContent={() => (
          <>
            <ModalHeader>
              <span />
              <p>Xác nhận hồ sơ</p>
              <CloseIcon onClick={onClose} />
            </ModalHeader>

            <ConfirmQuitContentWrapper>
              <p>Bạn có muốn ứng tuyển bằng hồ sơ đã tạo sẵn.</p>
              <CandidateWrapper>
                <TopColumn>
                  <img className="avatar" alt="avatar" src={avatar} />

                  <CandidateInfo>
                    <div className="full-name">{jobseeker?.full_name}</div>

                    <SatisfiedStatus jobseeker={jobseeker} />

                    <Status
                      icon={candidateStatus.icon}
                      color={candidateStatus.color}
                    >
                      <span className="icon" />
                      <span className="name">{candidateStatus.name}</span>
                    </Status>
                  </CandidateInfo>
                </TopColumn>

                <BottomItem>
                  <img
                    alt="date"
                    src="/icons/job-icon-grey.svg"
                    width={16}
                    height={16}
                  />
                  <span>{jobTypes.join(', ')}</span>
                </BottomItem>

                <BottomInfo>
                  <BottomItem>
                    <img
                      alt="date"
                      src="/icons/location-icon-fill.svg"
                      width={16}
                      height={16}
                    />
                    <span>
                      {getCandidatesLocation(
                        jobseeker?.locations,
                        citiesConfig
                      )}
                    </span>
                  </BottomItem>

                  <BottomItem>
                    <img
                      alt="view"
                      src="/icons/eye-fill.svg"
                      width={16}
                      height={16}
                    />
                    <span>{jobseeker?.view || 0} lượt xem</span>
                  </BottomItem>
                </BottomInfo>
              </CandidateWrapper>
            </ConfirmQuitContentWrapper>

            <ModalFooter>
              <Button
                variant={ButtonVariant.solidGreen}
                onClick={onApplyExistInfo}
              >
                <img src="/icons/apply.svg" />
                Ứng tuyển bằng hồ sơ
              </Button>

              <Button variant={ButtonVariant.ghost} onClick={onOpenEditInfo}>
                <span>Chỉnh sửa hồ sơ</span>
                {missingFieldCount && (
                  <EditBadge>{missingFieldCount}</EditBadge>
                )}
              </Button>
            </ModalFooter>
          </>
        )}
      />
    </>
  );
};
