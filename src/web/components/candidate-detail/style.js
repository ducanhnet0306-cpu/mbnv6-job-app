import styled, { css } from 'styled-components';
import {
  copyToClipboard,
  formatDate,
  getCandidateCoverLetter,
  getCandidateLocationDetail,
  getCandidatesLocation,
  getCandidateStatus,
  getCoverBackgroundColor,
  readSalary,
  toVnDate
} from '@/utils/common';
import { device, size } from '@/styles/break-points';
import { toast } from 'react-toastify';
import { Button, ButtonVariant } from '../common/form';
import { Fragment } from 'react';
import { getCandidateGA } from '@/utils/ga';
import { Resources } from '@/resources';
import ResumeForm from '../common/resume-form';
import { useAppContext } from '@/context';

const StyledFontSize = css`
  font-size: 14px;
  line-height: 21px;
  color: #64646d;
  font-weight: 400;
  ${device.down.lg`
    font-size: 13px;
    line-height: 20px;
  `}
`;

export const CandidateDetailContainer = styled.div`
  ${device.down.lg`
    width: 100%;
  `}
`;

export const CandidateDetailWrapper = styled.div`
  margin: 0 0 24px;

  ${device.down.lg`
    margin: 0;
  `}
`;

export const CandidateContent = styled.div`
  display: flex;
  gap: 20px;
  align-items: start;
  ${device.down.lg`
    background-color: #fff;
    padding: 16px 12px;
    flex-flow: row wrap;
  `}
`;

const LeftColumnWrapper = styled.div`
  min-width: 368px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${device.down.lg`
    width: 100%;
    padding: 0;
    gap: 24px;
  `}
`;

const ProfileWrapper = styled.div`
  padding: 16px;
  border-radius: 8px;
  border: solid 1px var(--gray30);
  background-color: var(--state-white);

  ${device.down.lg`
    border: none;
    padding: 0;
  `}

  ${device.down.md`
    display: flex;
    flex-direction: column;
    gap: 4px;
  `}
`;

const ProfileContent = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 8px;
  align-items: center;

  img.avatar {
    width: 132px;
    height: 132px;
    border-radius: 50%;
  }

  @media (max-width: ${size.lg}px) {
    flex-direction: row;
    gap: 8px;
    align-items: center;

    img.avatar {
      width: 80px;
      height: 80px;
    }
  }
`;

const ProfileDetail = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 100%;

  h3.full-name {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;

    word-break: break-word;
  }

  > span {
    font-size: 14px;
    line-height: 21px;
    text-align: center;
  }

  ${device.down.lg`
    gap: 4px; 
    max-width: calc(100% - 88px);
    padding: 0;

    h3.full-name {
      text-align: left;
      font-size: 15px;
      line-height: 21px;
    }
  `}
`;

const Cover = styled.div`
  width: 140px;
  height: 140px;
  position: relative;

  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  ${device.down.lg`
    width: 80px;
    height: 80px;
    img {
      border-radius: 4px;
    }
  `}
`;

const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  border-radius: 4px;
  background: #5e89d1;
  gap: 4px;
  padding: 1px 5px;
  width: 90px;

  span {
    font-size: 14px;
    line-height: 21px;
    color: #fff;

    ${device.down.md`
      font-size: 10px;
      line-height: 15px;
    `}
  }

  ${device.down.lg`
    gap: 2px;
    padding: 1px 5px;
    left: 6px;
  `}
`;

const BadgeWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 16px;
  row-gap: 2px;
  height: 22px;

  white-space: nowrap;

  ${device.down.md`
    flex-direction: column;
  `}
`;

const JobStatus = styled.div`
  height: 22px;
  display: flex;
  gap: 2px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 20px;
    height: 20px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;

    color: ${props => props.color};
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
      font-size: 12px;
    }
  `}
`;

const UpdatedAndLocation = ({ updated, citiesConfig, locations }) => (
  <LocationAndUpdatedWrapper>
    <Item>
      <span>Khu vực: </span>
      <span>
        {locations && locations.length > 0 && citiesConfig[locations[0]]?.name}
      </span>
    </Item>

    {updated && (
      <Item>
        <span>Cập nhật: </span>
        <span>{toVnDate(updated)}</span>
      </Item>
    )}
  </LocationAndUpdatedWrapper>
);

const LocationAndUpdatedWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;

  ${device.down.lg`
    flex-direction: column;
  `}
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  span {
    ${StyledFontSize}
  }

  ${device.down.lg`
    max-width: 100%;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    overflow-wrap: break-word;
  `}
`;

const ContactWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border: solid 1px var(--gray30);
  border-radius: 8px;
  background-color: var(--state-white);

  @media (max-width: ${size.lg}px) {
    border: none;
    padding: 0;
  }
`;

const ContactContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3.contact-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #212325;

    ${device.down.lg`
      display: block;
    `}
  }
  span.verified {
    margin-left: 12px;
    padding: 4px;
    height: 16px;
    background-color: #078959;
    border-radius: 4px;
    color: #fff;
    font-size: 10px;
    font-weight: 400;
    line-height: 15px;
  }
`;

const labelLockedCss = css`
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: #808089;
`;
const labelUnlockedCss = css`
  font-size: 14px;
  font-weight: 700;
  line-height: 21px;
  color: #000;

  ${device.down.lg`
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
  `}
`;

const ContactInput = styled.div`
  .label {
    display: flex;
    gap: 4px;
    margin-bottom: 4px;
    align-items: center;

    ${props => (props.locked ? labelLockedCss : labelUnlockedCss)}
  }

  .locked {
    height: 40px;
    padding: 8px 10px;
    border-radius: 8px;
    display: flex;
    gap: 4px;
    align-items: center;
    border: dashed 1px #454749;
    justify-content: center;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #454749;

    img {
      width: 16px;
      height: 16px;
    }
  }

  .unlocked {
    height: 40px;

    .input {
      display: flex;
      gap: 4px;
      justify-content: space-between;

      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      color: #000;

      span {
        overflow: hidden;
        text-overflow: ellipsis;
      }

      img {
        width: 20px;
        height: 20px;
        cursor: pointer;
      }
    }

    ${device.down.lg`
      height: 21px; 

      .input {
        justify-content: start;

        img {
          width: 16px;
          height: 16px;
        }
      }
    `}
  }
`;

const InputDivider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

const Input = ({ locked, verified, label, value, onCopy }) => (
  <ContactInput locked={locked}>
    {!locked && (
      <div className="unlocked">
        <div className="input">
          <span>{value}</span>
          <img
            alt=""
            src="/icons/copy.svg"
            width={20}
            height={20}
            onClick={onCopy}
          />
        </div>
        <InputDivider />
      </div>
    )}
  </ContactInput>
);

const AvatarBackground = styled.div`
  background-color: ${props => props.bgColor};
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;

  span {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #ffffff;
  }
`;

export const LeftColumn = ({
  detail,
  citiesConfig,
  onUnlockCandidate,
  totalView,
  isMobile,
  setOpenLogin,
  setReturnUrl
}) => {
  const {
    state: {
      user: { self }
    }
  } = useAppContext();
  const candidateStatus = getCandidateStatus(detail.is_ready);

  const bgColor = getCoverBackgroundColor(detail?.user_id);

  const onCopy = (value, toastMsg) => {
    copyToClipboard(value);
    toast.info(toastMsg);
  };

  const onChat = () => {
    trackingChatCandidate();
    openChat();
  };

  const openChat = () => {
    window.open(
      Resources.pages.chat({
        user_id: detail.user_id,
        classified_id: 0
      })
    );
  };

  const trackingChatCandidate = () => {
    dataLayer.push({
      event: 'click_chat_candidate',
      user_id: self?.id ?? null,
      ...getCandidateGA(detail, citiesConfig)
    });
  };

  return (
    <LeftColumnWrapper>
      <ProfileWrapper>
        <ProfileContent>
          <Cover>
            {detail.avatar ? (
              <img className="avatar" src={detail.avatar} alt="avatar" />
            ) : (
              <AvatarBackground bgColor={bgColor}>
                <span>{getCandidateCoverLetter(detail?.full_name)}</span>
              </AvatarBackground>
            )}
          </Cover>

          <ProfileDetail>
            <h3 className="full-name">{detail.full_name}</h3>

            {detail.is_satisfied && (
              <GoodCandidateBadge>
                <img src="/icons/good-candidate.svg" alt="" />
                <span className="name">Hồ sơ tốt</span>
              </GoodCandidateBadge>
            )}

            {detail.is_ready && (
              <BadgeWrapper>
                <JobStatus
                  icon={candidateStatus.icon}
                  color={candidateStatus.color}
                >
                  <span className="icon" />
                  <span className="name">{candidateStatus.name}</span>
                </JobStatus>
              </BadgeWrapper>
            )}

            <UpdatedAndLocation
              updated={detail?.updated}
              citiesConfig={citiesConfig}
              locations={detail?.locations}
            />
          </ProfileDetail>
        </ProfileContent>
      </ProfileWrapper>

      <ContactWrapper>
        <ContactContent>
          <h3 className="contact-title">
            Liên hệ với tôi qua <span className="verified">Đã xác thực</span>
          </h3>

          <Input
            label="Số điện thoại"
            value={detail.phone}
            locked={!detail.is_paid}
            verified
            onCopy={() => onCopy(detail.phone, 'Đã sao chép số điện thoại')}
          />

          {detail.email && (
            <Input
              label="Email"
              value={detail.email}
              locked={!detail.is_paid}
              onCopy={() => onCopy(detail.email, 'Đã sao chép email')}
            />
          )}
        </ContactContent>

        <div className="buy-button">
          {detail.is_paid ? (
            <Button variant={ButtonVariant.solidBlue} onClick={onChat}>
              <img
                alt=""
                src="/icons/candidate-message.svg"
                width={20}
                height={20}
              />
              <span>Nhắn tin</span>
            </Button>
          ) : (
            <Button
              variant={ButtonVariant.solidBlue}
              onClick={onUnlockCandidate}
            >
              <img
                alt=""
                src="/icons/locked-white.svg"
                width={20}
                height={20}
              />
              <span>Mở khóa liên hệ</span>
            </Button>
          )}
        </div>
      </ContactWrapper>
      {!isMobile && (
        <ResumeForm setOpenLogin={setOpenLogin} setReturnUrl={setReturnUrl} />
      )}
    </LeftColumnWrapper>
  );
};

const RightColumnWrapper = styled.div`
  width: calc(100% - 314px - 24px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-radius: 8px;
  border: solid 1px var(--gray30);
  background-color: #fff;
  padding: 16px;

  ${device.down.lg`
    width: 100%;
    gap: 12px;
    padding: 0;
    border: none;
  `}
`;

const RightColumnContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3.title {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #000000;
  }
`;

const RightColumnContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${device.down.lg`
    gap: 12px;
  `}
`;

const Divider = styled.div`
  ${device.down.lg`
   width: 100%;
   height: 1px;
   background-color: #ecedef;
  `}
`;

const Gender = styled.div`
  display: flex;
  flex-flow: row wrap;
  column-gap: 24px;

  .item {
    width: calc(25% - 24px);
  }

  ${device.down.lg`
    gap: 12px;
  `}
`;

const TextDisplayWrapper = styled.div`
  min-height: 10px;

  .label {
    margin-bottom: 4px;
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #212325;
  }

  .value {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
  }

  .ul-value {
    list-style-type: disc;
    padding-left: 20px;
    margin-top: 4px;
  }

  .ul-value li {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
  }
`;

const TagDisplayWrapper = styled.div`
  min-height: 47px;

  .label {
    margin-bottom: 4px;

    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #212325;
  }

  .value {
    display: flex;
    flex-flow: row wrap;
    gap: 8px;

    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }
`;

export const TagItem = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #000000;

  &:not(:last-child)::after {
    content: '/';
    margin-left: 5px;
  }
`;

export const ValueContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`;

export const TimelineContainer = styled.div`
  display: flex;
  gap: 16px;
  padding: 0 16px 0 0;
  flex: none;
  order: 4;
  align-self: stretch;
  position: relative;

  &::before {
    content: ' ';
    position: absolute;
    top: 20px;
    left: 4px;
    width: 1px;
    height: 90%;
    background-color: #e5e7eb;
  }
  .content {
    display: flex;
    gap: 4px;
    flex-direction: column;
  }
`;

export const TimelineWrapper = styled.div`
  position: relative;
  width: 5px; /* Width to accommodate the dot */
  height: 100%;
  min-height: inherit;
`;

export const TimelineDot = styled.div`
  position: absolute;
  top: 5px;
  left: 0;
  width: 9px;
  height: 9px;
  background-color: #e5e7eb;
  border-radius: 50%;
`;

const TextDisplay = ({ label, value }) => (
  <TextDisplayWrapper>
    <div className="label">{label}</div>
    <div className="value">{value}</div>
  </TextDisplayWrapper>
);

const TaskDisplay = ({ label, value }) => (
  <TextDisplayWrapper>
    <span className="label">{label} </span>
    <span className="value">{value}</span>
  </TextDisplayWrapper>
);

const MainTaskDisplay = ({ label, value }) => (
  <TextDisplayWrapper>
    <div className="label">{label}</div>
    <ul className="ul-value">
      {Array.isArray(value) ? (
        value.map((item, index) => (
          <li key={index} className="font-normal">
            {item}
          </li>
        ))
      ) : (
        <li className="font-normal">{value}</li>
      )}
    </ul>
  </TextDisplayWrapper>
);

const TagDisplay = ({ label, values, string = '' }) => (
  <TagDisplayWrapper>
    <div className="label">{label}</div>
    <ValueContainer>
      {string ? (
        <TagItem>{string}</TagItem>
      ) : (
        <> {values?.map(v => v && <TagItem key={v}>{v}</TagItem>)}</>
      )}
    </ValueContainer>
  </TagDisplayWrapper>
);

export const CompanyName = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
`;

export const RightColumn = ({ detail, citiesConfig, jobConfig }) => {
  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const jobTypes =
    detail.job_types?.map(i => getJobConfigValue('job_types', i)) || [];

  const getLocation = id => citiesConfig[id]?.name || '';
  const locations = detail.locations?.map(l => getLocation(l)) || [];

  const gender = getJobConfigValue('gender', detail.gender);
  const education = getJobConfigValue('education', detail.education);

  const constract_type = getJobConfigValue(
    'job_contract_type',
    detail.contract_type
  );

  let benefits = [];
  if (Array.isArray(detail.benefit_ids)) {
    benefits = detail.benefit_ids.map(b => getJobConfigValue('benefits', b));
  }

  const showBenefit =
    constract_type || detail.salary > 0 || benefits.length > 0;

  const experience = getJobConfigValue('experience', detail.experience);
  const old_position = getJobConfigValue(
    'jobseeker_position',
    detail.old_position
  );

  const showExperience =
    experience ||
    detail.skills ||
    (detail.has_experience &&
      (detail.old_company || old_position || detail.old_job_description));

  let locationName = '';
  if (detail?.locations?.length > 0) {
    const locationsDistrict = getCandidateLocationDetail(
      detail.locations,
      citiesConfig
    );
    const locationsCity = getCandidatesLocation(detail.locations, citiesConfig);
    if (detail.locations.length == 1) {
      locationName = locationsCity;
    } else {
      locationName = `${locationsDistrict.join(' / ')} (${locationsCity})`;
    }
  }

  return (
    <RightColumnWrapper>
      <RightColumnContentWrapper>
        <Divider />
        <h3 className="title">Thông tin cá nhân</h3>

        <RightColumnContent>
          <Gender>
            {gender && (
              <div className="item">
                <TextDisplay label="Giới tính" value={gender} />
              </div>
            )}

            <div className="item">
              <TextDisplay label="Độ tuổi" value={detail.age} />
            </div>
          </Gender>

          {education && (
            <TextDisplay label="Trình độ học vấn" value={education} />
          )}

          {locations.length > 0 && (
            <TagDisplay label="Khu vực muốn làm việc" string={locationName} />
          )}

          <TagDisplay label="Ngành nghề ứng tuyển" values={jobTypes} />
        </RightColumnContent>
      </RightColumnContentWrapper>

      {showBenefit && (
        <RightColumnContentWrapper>
          <Divider />
          <h3 className="title">Mong muốn về công việc của tôi</h3>

          <RightColumnContent>
            {constract_type && (
              <TextDisplay label="Loại hình công việc" value={constract_type} />
            )}

            {detail.salary > 0 && (
              <TextDisplay
                label="Mức lương mong muốn"
                value={readSalary(detail.salary)}
              />
            )}

            {benefits.length > 0 && (
              <TextDisplay
                label="Quyền lợi mong muốn"
                value={benefits.join(' / ')}
              />
            )}
          </RightColumnContent>
        </RightColumnContentWrapper>
      )}

      {showExperience && (
        <RightColumnContentWrapper>
          <Divider />

          <h3 className="title">Kinh nghiệm làm việc</h3>

          <RightColumnContent>
            {experience && (
              <TextDisplay label="Tổng số năm kinh nghiệm" value={experience} />
            )}

            {detail.skills && (
              <TextDisplay label="Giới thiệu bản thân" value={detail.skills} />
            )}

            {detail.has_experience && (
              <>
                {detail.experiences &&
                  detail.experiences.map((item, index) => (
                    <Fragment key={index}>
                      {item?.company_name && (
                        <TimelineContainer key={index}>
                          <TimelineWrapper>
                            <TimelineDot />
                          </TimelineWrapper>
                          <div className="content">
                            {item.company_name && (
                              <CompanyName>{item.company_name}</CompanyName>
                            )}

                            {(item.start_date || item.end_date) && (
                              <TextDisplay
                                value={`${formatDate(
                                  item.start_date,
                                  'yyyy'
                                )} - ${formatDate(item.end_date, 'yyyy')}`}
                              />
                            )}

                            {item.position && (
                              <TaskDisplay
                                label="Chức vụ:"
                                value={getJobConfigValue(
                                  'jobseeker_position',
                                  item.position
                                )}
                              />
                            )}

                            {item.description && (
                              <MainTaskDisplay
                                label="Công việc chính:"
                                value={item.description}
                              />
                            )}
                          </div>
                        </TimelineContainer>
                      )}
                    </Fragment>
                  ))}
              </>
            )}
          </RightColumnContent>
        </RightColumnContentWrapper>
      )}
    </RightColumnWrapper>
  );
};
