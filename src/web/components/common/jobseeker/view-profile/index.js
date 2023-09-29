import { CloseIcon, ModalHeader } from '@/components/job-apply/style';
import Modal from '../../modal';
import {
  BadgeWrapper,
  BlockWrapper,
  CopyIcon,
  DateItem,
  DateWrapper,
  Description,
  GoodCandidate,
  JobStatus,
  ModalFooter,
  Profile,
  ProfileInfo,
  ViewProfileContent
} from './style';
import {
  getCandidateStatus,
  numberWithDots,
  salaryFormat,
  toVnDate
} from '@/utils/common';
import { Resources } from '@/resources';
import { Button, ButtonVariant } from '../../form';
import { toast } from 'react-toastify';

const ViewProfile = ({
  jobseeker,
  onClose,
  jobConfig,
  citiesConfig,
  onEditProfile
}) => {
  const candidateStatus = getCandidateStatus(jobseeker.is_ready);
  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;

  const location =
    jobseeker.district_id > 0
      ? citiesConfig[jobseeker.district_id]?.name
      : citiesConfig[jobseeker.city_id]?.name;

  const locations = jobseeker.locations?.map(l => citiesConfig[l]?.name);

  const jobTypes = jobseeker.job_types?.map(
    j => jobConfig.job_types.find(i => i.id === j)?.name
  );

  const onEdit = () => {
    onEditProfile();
    onClose();
  };

  const onCopy = () => {
    navigator.clipboard.writeText(jobseeker.phone);
    toast.info('Đã sao chép số điện thoại');
  };

  return (
    <>
      <ModalHeader>
        <span />
        <h3>Hồ sơ ứng viên</h3>
        <CloseIcon onClick={onClose} />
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
              <DateItem className="location">
                <span className="icon" />
                <span className="title">{location}</span>
              </DateItem>
              <DateItem className="updated">
                <span className="icon" />
                <span className="title">{toVnDate(jobseeker.updated)}</span>
              </DateItem>
            </DateWrapper>
          </ProfileInfo>
        </Profile>

        <BlockWrapper>
          <div className="title">Liên hệ với tôi qua</div>
          <Description>
            <span className="label verify">Số điện thoại</span>
            <span className="value">
              {jobseeker.phone}
              <CopyIcon onClick={onCopy} />
            </span>
          </Description>
          <Description>
            <span className="label">Email</span>
            <span className="value">{jobseeker.email}</span>
          </Description>
        </BlockWrapper>

        <BlockWrapper>
          <div className="title">Thông tin cá nhân của tôi</div>
          <Description>
            <span className="label">Địa chỉ</span>
            <span className="value">{jobseeker.address}</span>
          </Description>

          <Description>
            <span className="label">Giới tính</span>
            <span className="value">
              {jobConfig.jobseeker_gender
                ? jobConfig.jobseeker_gender[jobseeker.gender]?.name
                : ''}
            </span>
          </Description>

          <Description>
            <span className="label">Độ tuổi</span>
            <span className="value">{jobseeker.age} tuổi</span>
          </Description>

          <Description>
            <span className="label">Khu vực muốn làm việc</span>
            <span className="value tags">
              {locations.map(l => (
                <span key={l} className="tag-item">
                  {l}
                </span>
              ))}
            </span>
          </Description>

          <Description>
            <span className="label">Ngành nghề ứng tuyển</span>
            <span className="value tags">
              {jobTypes.map(j => (
                <span key={j} className="tag-item">
                  {j}
                </span>
              ))}
            </span>
          </Description>
        </BlockWrapper>

        <BlockWrapper>
          <div className="title">Mong muốn về công việc của tôi</div>
          <Description>
            <span className="label">Hình thức trả lương</span>
            <span className="value tags">
              <span className="tag-item">
                {jobConfig.job_salary_type[jobseeker.salary_type]?.name}
              </span>
            </span>
          </Description>

          <Description>
            <span className="label">Loại hình công việc</span>
            <span className="value tags">
              <span className="tag-item">
                {jobConfig.job_contract_type[jobseeker.contract_type]?.name}
              </span>
            </span>
          </Description>

          <Description>
            <span className="label">Mức lương mong muốn</span>
            <span className="value">
              {salaryFormat(jobseeker.min_salary, jobseeker.max_salary)}
            </span>
          </Description>

          <Description>
            <span className="label">Quyền lợi mong muốn</span>
            <span className="value">{jobseeker.benefits}</span>
          </Description>
        </BlockWrapper>

        <BlockWrapper>
          <div className="title">Kinh nghiệm làm việc của tôi</div>
          {jobseeker.has_experience && (
            <>
              <Description>
                <span className="label"></span>
                <span className="value">{jobseeker.old_company}</span>
              </Description>

              <Description>
                <span className="label">Công việc phụ trách chính</span>
                <span className="value">{jobseeker.old_job_description}</span>
              </Description>
            </>
          )}

          <Description>
            <span className="label">Mô tả năng lực</span>
            <span className="value">{jobseeker.skills}</span>
          </Description>
        </BlockWrapper>
      </ViewProfileContent>

      <ModalFooter>
        <Button onClick={onEdit} variant={ButtonVariant.solidBlue}>
          Sửa hồ sơ
        </Button>
      </ModalFooter>
    </>
  );
};

export const ViewProfileModal = ({
  onClose,
  jobseeker,
  jobConfig,
  citiesConfig,
  onEditProfile
}) => {
  return (
    <Modal
      isActive
      setActive={onClose}
      mobileFull={false}
      cssBody={`
        max-width: 522px;
      `}
      renderContent={() => (
        <ViewProfile
          jobseeker={jobseeker}
          onClose={onClose}
          jobConfig={jobConfig}
          citiesConfig={citiesConfig}
          onEditProfile={onEditProfile}
        />
      )}
    />
  );
};
