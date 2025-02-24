import styled, { css } from 'styled-components';
import {
  copyToClipboard,
  formatDate,
  getCandidateCoverLetter,
  getCandidateStatus,
  getCoverBackgroundColor,
  numberWithDots,
  readSalary,
  toVnDate,
  toastUnimplementFeature
} from '@/utils/common';
import { device, size } from '@/styles/break-points';
import { toast } from 'react-toastify';
import { Button, ButtonVariant } from '../common/form';
import { Fragment } from 'react';
import { getCandidateGA } from '@/utils/ga';
import { Resources } from '@/resources';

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
  flex-flow: row wrap;
  gap: 24px;

  ${device.down.lg`
    background-color: #fff;
    padding: 16px 12px;
  `}
`;

const LeftColumnWrapper = styled.div`
  width: 314px;
  display: flex;
  flex-direction: column;
  gap: 12px;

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
  flex-direction: column;
  gap: 16px;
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
  padding: 0 28px;

  h3.full-name {
    text-align: center;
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
  width: 100px;
  height: 100px;
  position: relative;

  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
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
  justify-content: center;
  gap: 4px;
  border-radius: 8px;
  background: #084ab9a6;
  padding: 1px 8px;

  position: absolute;
  left: 7px;
  bottom: 4px;

  span {
    font-size: 12px;
    line-height: 18px;
    color: #fff;

    ${device.down.md`
      font-size: 10px;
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
    width: 16px;
    height: 16px;
    background: url(${props => props.icon}) center no-repeat;
  }

  .name {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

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

const GoodCandidate = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 2px 0;

  .icon {
    width: 16px;
    height: 16px;
    background: url('/icons/jobseeker-good-profile.svg') center no-repeat;
  }

  .name {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;

    color: var(--default);
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
    }
  `}
`;

const DateWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const DateItem = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;

  .icon {
    width: 16px;
    height: 16px;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: var(--gray70);
  }

  &.updated .icon {
    background: url('/icons/clock-fill.svg') center no-repeat;
  }

  &.view .icon {
    background: url('/icons/eye-fill.svg') center no-repeat;
  }

  ${device.down.lg`
    .title {
      font-size: 12px;
    }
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

    .buy-button {
      display: flex;
      width: 100%;
      position: fixed;
      background-color: #fff;
      bottom: 0;
      left: 0;
      padding: 12px 16px 24px;
      border-top: solid 1px #ebebf0;
    }
  }
`;

const ContactContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3.contact-title {
    display: none;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
    color: #000;

    ${device.down.lg`
      display: block;
    `}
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

    span.verified {
      padding: 0 4px;
      height: 16px;
      background-color: #078959;
      border-radius: 4px;
      color: #fff;
      font-size: 10px;
      font-weight: 400;
      line-height: 15px;
    }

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

const TotalView = styled.div`
  font-size: 12px;
  font-style: italic;
  font-weight: 400;
  line-height: 18px;
  color: #084ab9;
`;

const InputDivider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

const Input = ({ locked, verified, label, value, onCopy }) => (
  <ContactInput locked={locked}>
    <div className="label">
      <span>{label}</span>
      {verified && <span className="verified">Đã xác thực</span>}
    </div>

    {locked ? (
      <div className="locked">
        <img alt="" src="/icons/locked.svg" width={20} height={20} />
        <span>Mua hồ sơ để mở khóa</span>
      </div>
    ) : (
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
  border-radius: 4px;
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
  totalView
}) => {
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

            {detail.is_satisfied && (
              <GoodCandidateBadge>
                <img src="/icons/good-candidate.svg" alt="" />
                <span className="name">Hồ sơ tốt</span>
              </GoodCandidateBadge>
            )}
          </Cover>

          <ProfileDetail>
            <h3 className="full-name">{detail.full_name}</h3>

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

            <DateWrapper>
              <DateItem className="updated">
                <span className="icon" />
                <span className="title">{toVnDate(detail.updated)}</span>
              </DateItem>
              <DateItem className="view">
                <span className="icon" />
                <span className="title">
                  {numberWithDots(detail.view || 0)} lượt xem
                </span>
              </DateItem>
            </DateWrapper>
          </ProfileDetail>
        </ProfileContent>
      </ProfileWrapper>

      <ContactWrapper>
        <ContactContent>
          <h3 className="contact-title">Liên hệ với tôi qua</h3>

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

          {!detail.is_paid && (
            <>
              {totalView > 0 && (
                <TotalView>* Bạn có {totalView} lượt xem hồ sơ</TotalView>
              )}
            </>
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
              <span>Mua hồ sơ</span>
            </Button>
          )}
        </div>
      </ContactWrapper>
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
    margin-bottom: 85px;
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
  width: 100%;
  height: 1px;
  background-color: #ecedef;
`;

const Gender = styled.div`
  display: flex;
  flex-flow: row wrap;
  column-gap: 24px;

  .item {
    width: calc(25% - 24px);
  }

  ${device.down.lg`
    flex-direction: column;
    gap: 12px;

    .item {
      width: 100%;
    }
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

export const TimelineLine = styled.div`
  position: absolute;
  top: 10px; /* Start after the dot */
  left: 4px; /* Center the line with the dot */
  width: 1px;
  height: calc(100% - 30px);
  background-color: #e5e7eb;
  min-height: 142px; /* 150px - 8px (dot height) */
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

const TagDisplay = ({ label, values }) => (
  <TagDisplayWrapper>
    <div className="label">{label}</div>
    <ValueContainer>
      {values?.map(v => v && <TagItem key={v}>{v}</TagItem>)}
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

  return (
    <RightColumnWrapper>
      <RightColumnContentWrapper>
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
            <TagDisplay label="Khu vực muốn làm việc" values={locations} />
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
                      <TimelineContainer key={index}>
                        <TimelineWrapper>
                          <TimelineDot />
                          <TimelineLine />
                        </TimelineWrapper>
                        <div className="flex flex-col gap-2">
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
