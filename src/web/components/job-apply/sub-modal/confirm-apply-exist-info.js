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

const SubModalWrapper = styled.div`
  position: fixed;
  left: 0;
  z-index: 9002;
  visibility: visible;
  opacity: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  outline: 0;
  top: 0;
  ${device.down.lg`
    display: flex;
    align-items: center;
  `}
`;

export const SubModalDialog = styled.div`
  position: relative;
  width: auto;
  display: flex;
  align-items: center;
  ${device.up.lg`
    min-height: calc(100% - 60px);
    margin: 20px auto;
    max-width: 400px;
  `}
  ${device.down.lg`
    width: 100%;
  `}
`;
const SubModalContent = styled.div`
  width: 100%;
  background-color: var(--state-white);
  position: relative;
  border-radius: 16px;
  ${device.down.lg`
    width: calc(100% - 16px);
  `}
  margin: 0 auto;
  padding: 16px 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const SubModalBackDrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #000;
  visibility: visible;
  opacity: 0.3;
  -webkit-animation: fadeIn 1s;
  animation: fadeIn 1s;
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
  gap: 2px;
  height: 69px;

  .full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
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

  span {
    color: var(--gray70);
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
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

const WarningAddField = styled.div`
  display: flex;
  gap: 2px;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/candidate-badge.svg') center no-repeat;
  }

  .name {
    color: #ffba00;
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
  const candidateStatus = getCandidateStatus(jobseeker.is_ready);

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

                    {jobseeker?.is_ready && (
                      <Status
                        icon={candidateStatus.icon}
                        color={candidateStatus.color}
                      >
                        <span className="icon" />
                        <span className="name">{candidateStatus.name}</span>
                      </Status>
                    )}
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
