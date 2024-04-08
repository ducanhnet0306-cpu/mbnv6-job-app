import {
  BadgeWrapper,
  BlockWrapper,
  CopyIcon,
  Description,
  JobStatus,
  OldCompany,
  Profile,
  ProfileInfo,
  ViewProfileContent
} from './style';
import {
  copyToClipboard,
  formatDate,
  getCandidateStatus,
  readSalary
} from '@/utils/common';
import { Resources } from '@/resources';
import { Button, ButtonVariant } from '../../form';
import { toast } from 'react-toastify';
import { Fragment } from 'react';
import Popup, { PopupType } from '../../popup';
import { ProfileStatus } from '@/components/jobseeker-box/style';

const ViewProfile = ({
  jobseeker,
  onClose,
  jobConfig,
  citiesConfig,
  onEditProfile
}) => {
  const candidateStatus = getCandidateStatus(jobseeker.is_ready, true);
  const avatar = jobseeker.avatar || Resources.images.defaultAvatar;

  const locations = jobseeker.locations?.map(l => citiesConfig[l]?.name);

  const jobTypes = jobseeker.job_types?.map(
    j => jobConfig.job_types.find(i => i.id === j)?.name
  );

  const onCopy = () => {
    copyToClipboard(jobseeker.phone);
    toast.info('Đã sao chép số điện thoại');
  };

  const getJobConfigValue = (name, id) => {
    const items = jobConfig[name];
    if (items) {
      return items.find(i => i.id === id)?.name || '';
    }
    return '';
  };

  const gender = getJobConfigValue('gender', jobseeker.gender);

  const contract_type = getJobConfigValue(
    'job_contract_type',
    jobseeker.contract_type
  );

  let benefits = [];
  if (Array.isArray(jobseeker.benefit_ids)) {
    benefits = jobseeker.benefit_ids.map(b => getJobConfigValue('benefits', b));
  }

  return (
    <>
      <ViewProfileContent>
        <Profile>
          <img alt="avatar" className="avatar" src={avatar} />

          <ProfileInfo>
            <h3 className="full-name">{jobseeker.full_name}</h3>
            <BadgeWrapper>
              <div className="satisfied-wrapper">
                <ProfileStatus jobseeker={jobseeker} />
              </div>

              <JobStatus
                icon={candidateStatus.icon}
                color={candidateStatus.color}
              >
                <span className="icon" />
                <span className="name">{candidateStatus.name}</span>
              </JobStatus>
            </BadgeWrapper>
          </ProfileInfo>
        </Profile>

        <BlockWrapper>
          {(jobseeker.phone || jobseeker.email) && (
            <div className="title">Liên hệ với tôi qua</div>
          )}

          {jobseeker.phone && (
            <>
              <Description>
                <span className="label verify">Số điện thoại</span>
                <span className="value">
                  {jobseeker.phone}
                  <CopyIcon onClick={onCopy} />
                </span>
              </Description>
            </>
          )}

          {jobseeker.email && (
            <Description>
              <span className="label">Email</span>
              <span className="value">{jobseeker.email}</span>
            </Description>
          )}
        </BlockWrapper>

        <BlockWrapper>
          {(jobseeker.gender ||
            jobseeker.age ||
            jobseeker.education ||
            locations?.length > 0 ||
            jobTypes.length > 0) && (
            <div className="title">Thông tin cá nhân của tôi</div>
          )}

          {jobseeker.gender && (
            <Description>
              <span className="label">Giới tính</span>
              <span className="value">{gender}</span>
            </Description>
          )}

          {jobseeker.age && (
            <Description>
              <span className="label">Độ tuổi</span>
              <span className="value">{jobseeker.age} tuổi</span>
            </Description>
          )}

          {jobseeker.education && (
            <Description>
              <span className="label">Trình độ học vấn</span>
              <span className="value">
                {getJobConfigValue('education', jobseeker.education)}
              </span>
            </Description>
          )}

          {locations?.length > 0 && (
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
          )}

          {jobTypes.length > 0 && (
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
          )}
        </BlockWrapper>

        <BlockWrapper>
          {(jobseeker.contract_type ||
            jobseeker.salary > 0 ||
            benefits.length > 0) && (
            <div className="title">Mong muốn về công việc của tôi</div>
          )}

          {jobseeker.contract_type && (
            <Description>
              <span className="label">Loại hình công việc</span>
              <span className="value tags">
                <span className="tag-item">{contract_type}</span>
              </span>
            </Description>
          )}

          {jobseeker.salary > 0 && (
            <Description>
              <span className="label">Mức lương mong muốn</span>
              <span className="value">{readSalary(jobseeker.salary)}</span>
            </Description>
          )}

          {benefits.length > 0 && (
            <Description>
              <span className="label">Quyền lợi mong muốn</span>
              <span className="value">{benefits.join(', ')}</span>
            </Description>
          )}
        </BlockWrapper>

        <BlockWrapper>
          {(jobseeker.experience ||
            jobseeker.has_experience ||
            jobseeker.skills) && (
            <div className="title">Kinh nghiệm làm việc của tôi</div>
          )}
          {jobseeker.experience && (
            <Description>
              <span className="label">Tổng số năm kinh nghiệm</span>
              <span className="value">
                {getJobConfigValue('experience', jobseeker.experience)}
              </span>
            </Description>
          )}

          {jobseeker.has_experience && (
            <>
              {jobseeker.experiences?.map((item, index) => (
                <Fragment key={index}>
                  {item.company_name && (
                    <OldCompany>
                      <span className="value">
                        {index + 1}. {item.company_name}
                      </span>
                    </OldCompany>
                  )}

                  {(item.start_date || item.end_date) && (
                    <Description>
                      <span className="label">Thời gian làm việc</span>
                      <span className="value">
                        {formatDate(item.start_date, 'MM/yyyy')} -{' '}
                        {formatDate(item.end_date, 'MM/yyyy')}
                      </span>
                    </Description>
                  )}

                  {item.position && (
                    <Description>
                      <span className="label">Chức vụ</span>
                      <span className="value">
                        {getJobConfigValue('jobseeker_position', item.position)}
                      </span>
                    </Description>
                  )}

                  {item.description && (
                    <Description>
                      <span className="label">Công việc phụ trách chính</span>
                      <span className="value">{item.description}</span>
                    </Description>
                  )}
                </Fragment>
              ))}
            </>
          )}

          {jobseeker.skills && (
            <Description>
              <span className="label">Mô tả năng lực</span>
              <span className="value">{jobseeker.skills}</span>
            </Description>
          )}
        </BlockWrapper>
      </ViewProfileContent>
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
  const renderFooter = () => (
    <Button onClick={onEdit} variant={ButtonVariant.solidBlue}>
      Sửa hồ sơ
    </Button>
  );

  const onEdit = () => {
    onEditProfile();
    onClose();
  };
  return (
    <Popup
      open
      onClose={onClose}
      scrollBody
      type={PopupType.subModal}
      closeWhenClickOutside={false}
      width="552px"
      headerConfig={{ title: 'Chi tiết hồ sơ' }}
      body={
        <ViewProfile
          jobseeker={jobseeker}
          onClose={onClose}
          jobConfig={jobConfig}
          citiesConfig={citiesConfig}
          onEditProfile={onEditProfile}
        />
      }
      footer={renderFooter()}
    />
  );
};
