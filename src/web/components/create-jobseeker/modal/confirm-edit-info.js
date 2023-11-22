import styled from 'styled-components';
import { device } from 'styles/break-points';
import { Resources } from 'resources';
import { getCandidateStatus, toVnDate } from '@/utils/common';
import { Button, ButtonVariant } from '@/components/common/form';
import Modal from '@/components/common/modal';

const CloseIcon = styled.button`
  background: url('/icons/x-button.svg') center no-repeat;
  width: 24px;
  height: 24px;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;

  p {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
  }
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

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  p {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
  }
`;

const ModalFooter = styled.div`
  display: flex;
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
  gap: 2px;
  height: 69px;
  max-width: calc(100% - 80px);

  .full-name {
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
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

export const ConfirmEditInfoModal = ({
  onClose,
  onApplyNewInfo,
  onKeepOldInfo,
  jobseeker
}) => {
  const onEditExistInfo = () => {
    onApplyNewInfo(jobseeker);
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

  const renderContent = () => (
    <SubModalContent>
      <ModalHeader>
        <span />
        <p>Xác nhận hồ sơ</p>
        <CloseIcon onClick={onClose} />
      </ModalHeader>

      <Content>
        <p>
          Số điện thoại đã có hồ sơ bạn có muốn giữ nguyên hồ sơ đã có không?
        </p>
        <CandidateWrapper>
          <TopColumn>
            <img className="avatar" alt="avatar" src={avatar} />

            <CandidateInfo>
              <div className="full-name">{jobseeker?.full_name}</div>
              {jobseeker.is_ready && (
                <Status
                  icon={candidateStatus.icon}
                  color={candidateStatus.color}
                >
                  <span className="icon" />
                  <span className="name">{candidateStatus.name}</span>
                </Status>
              )}

              {missingFieldCount && (
                <WarningAddField>
                  <span className="icon" />
                  <span className="name">{`Thêm ${missingFieldCount} mục để đạt hồ sơ tốt`}</span>
                </WarningAddField>
              )}
            </CandidateInfo>
          </TopColumn>

          <BottomInfo>
            <BottomItem>
              <img alt="date" src="/icons/clock.svg" width={16} height={16} />
              <span>
                {jobseeker &&
                  toVnDate(jobseeker.changed_at || jobseeker.updated)}
              </span>
            </BottomItem>

            <BottomItem>
              <img alt="view" src="/icons/eye.svg" width={16} height={16} />
              <span>{jobseeker?.view || 0}</span>
            </BottomItem>
          </BottomInfo>
        </CandidateWrapper>
      </Content>

      <ModalFooter>
        <Button variant={ButtonVariant.solidBlue} onClick={onEditExistInfo}>
          Không, tạo hồ sơ mới
        </Button>

        <Button variant={ButtonVariant.ghost} onClick={onKeepOldInfo}>
          <span>Có, sử dụng hồ sơ cũ</span>
        </Button>
      </ModalFooter>
    </SubModalContent>
  );

  return (
    <Modal
      isActive
      setIsActive={() => onClose()}
      mobileFull={false}
      cssBody={`
        max-width: 400px;
      `}
      renderContent={renderContent}
    />
  );
};
