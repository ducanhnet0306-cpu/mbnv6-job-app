import styled from 'styled-components';
import { Resources } from 'resources';
import {
  getCandidateStatus,
  getCandidatesLocation,
  numberWithDots
} from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import { ProfileStatus } from '@/components/jobseeker-box/style';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;

  p {
    text-align: center;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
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

const WrapperBottom = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  .edit-info {
    text-decoration: underline;
    text-underline-offset: 2px;
    cursor: pointer;
    color: #084ab9;
    font-size: 12px;
    font-weight: 400;
  }
`;

export const ConfirmApplyExistInfoModal = ({
  onClose,
  onApplyJob,
  onOpenEditInfo,
  jobseeker,
  openApplyExistInfo,
  citiesConfig = {},
  jobConfig,
  onOpenCreateNewInfo
}) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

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
      <Popup
        open={openApplyExistInfo}
        onClose={onClose}
        type={PopupType.center}
        width={isMobile ? '344px' : '400px'}
        closeWhenClickOutside={false}
        headerConfig={{ title: 'Ứng tuyển tin đăng' }}
        body={
          <ContentWrapper>
            <CandidateWrapper>
              <TopColumn>
                <img className="avatar" alt="avatar" src={avatar} />

                <CandidateInfo>
                  <div className="full-name">{jobseeker?.full_name}</div>

                  <ProfileStatus jobseeker={jobseeker} />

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

              <WrapperBottom>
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
                    <span>{numberWithDots(jobseeker?.view || 0)} lượt xem</span>
                  </BottomItem>
                </BottomInfo>
                <span className="edit-info" onClick={onOpenEditInfo}>
                  Chỉnh sửa hồ sơ
                </span>
              </WrapperBottom>
            </CandidateWrapper>
          </ContentWrapper>
        }
        footer={
          <ModalFooter>
            <Button
              variant={ButtonVariant.solidGreen}
              onClick={onApplyExistInfo}
            >
              {/* <img src="/icons/apply.svg" alt="apply" /> */}
              Ứng tuyển bằng hồ sơ
            </Button>

            <Button
              variant={ButtonVariant.outline}
              onClick={onOpenCreateNewInfo}
            >
              <span>Tạo hồ sơ mới</span>
              {/* {missingFieldCount && <EditBadge>{missingFieldCount}</EditBadge>} */}
            </Button>
          </ModalFooter>
        }
      />
    </>
  );
};
