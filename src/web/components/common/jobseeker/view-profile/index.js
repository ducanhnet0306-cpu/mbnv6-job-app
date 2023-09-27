import { CloseIcon, ModalHeader } from '@/components/job-apply/style';
import Modal from '../../modal';
import {
  BadgeWrapper,
  DateItem,
  DateWrapper,
  GoodCandidate,
  JobStatus,
  Profile,
  ProfileInfo,
  ViewProfileContent
} from './style';
import { getCandidateStatus, numberWithDots, toVnDate } from '@/utils/common';
import { Resources } from '@/resources';

const ViewProfile = ({ jobseeker }) => {
  const candidateStatus = getCandidateStatus(jobseeker.is_ready);
  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;
  return (
    <>
      <ModalHeader>
        <span />
        <h3>Hồ sơ ứng viên</h3>
        <CloseIcon />
      </ModalHeader>

      <ViewProfileContent>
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
      </ViewProfileContent>
    </>
  );
};

export const ViewProfileModal = ({ onClose, jobseeker }) => {
  return (
    <Modal
      isActive
      setActive={onClose}
      mobileFull
      cssBody={`
        max-width: 522px;
      `}
      renderContent={() => <ViewProfile jobseeker={jobseeker} />}
    />
  );
};
