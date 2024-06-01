import styled, { css } from 'styled-components';
import { Constant, Resources } from '@/resources';
import {
  CalculateAge,
  copyToClipboard,
  formatDate,
  getCandidateStatus,
  readSalary,
  toVnDate
} from '@/utils/common';
import { device, size } from '@/styles/break-points';
import { toast } from 'react-toastify';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useAppContext } from '@/context';
import { GoodCandidateBadge } from '@/components/home/potential-candidate/style';
import { UpdatedAndLocation } from '@/components/candidates-listing/listing/style';
import { Controller } from 'react-hook-form';

export const CandidateDetailWrapper = styled.div`
  margin: 0 0 24px;

  ${device.down.lg`
    margin: 0;
  `}
`;

export const CandidateContent = styled.div`
  display: flex;
  gap: 16px;
  flex-direction: column;

  ${device.down.lg`
    background-color: #fff;
    padding: 16px 12px;
    height: calc(100vh - 200px);
  `}
`;

const LeftColumnWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;

  ${device.down.lg`
    width: 100%;
    padding: 0;
  `}
`;

export const ButtonWrapper = styled.div`
  display: grid;
  grid-template-columns: 155px auto;
  gap: 8px;
  width: 100%;
`;

const ProfileWrapper = styled.div`
  padding: 16px 16px 0 16px;
  border-radius: 8px;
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
  gap: 8px;
  align-items: center;

  img.avatar {
    width: 80px;
    height: 80px;
  }
`;

const ProfileDetail = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: calc(100% - 88px);

  h3.full-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    text-align: left;
    font-size: 15px;
    line-height: 21px;
    font-weight: 700;

    span.verified {
      padding: 4px;
      height: 16px;
      background-color: #078959;
      border-radius: 4px;
      color: #fff;
      font-size: 10px;
      font-weight: 400;
      line-height: 15px;
    }
  }
`;

const BadgeWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 16px;
  row-gap: 2px;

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
    font-size: 12px;
    font-weight: 400;
    line-height: 20px;

    color: ${props => props.color};
  }

  ${device.down.lg`
    height: 22px;
    .name {
      line-height: 18px;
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

const ContactWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 16px 0 16px;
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
    display: none;
    font-size: 15px;
    font-weight: 700;
    line-height: 24px;
    color: #212325;
    display: block;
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

const TotalView = styled.div`
  font-size: 12px;
  font-style: italic;
  font-weight: 400;
  line-height: 18px;
  color: #084ab9;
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
  }

  .unlocked {
    display: flex;
    align-items: center;

    .input {
      flex: none;
      width: 100%;
      display: flex;
      gap: 4px;
      padding: 2px 0;

      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      color: #084ab9;
      text-decoration: underline;
      text-underline-offset: 3px;
      white-space: nowrap;
      cursor: pointer;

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
  }
`;

export const CallButton = styled.button`
  width: 100%;
  height: 40px;
  background-color: #084ab9;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  position: relative;

  a {
    text-align: center;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  a::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  &::before {
    content: url('/icons/phone-white.svg');
  }
`;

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

const Input = ({ locked, verified, label, value, onCopy, icon }) => {
  if (!locked && !value) return null;
  return (
    <ContactInput locked={locked}>
      <div className="unlocked">
        <div className="unlocked">
          <div className="input" onClick={onCopy}>
            <img src={icon} alt="" width={24} height={24} />
            <span>{value}</span>
          </div>
        </div>
      </div>
    </ContactInput>
  );
};

export const LeftColumn = ({ detail, totalView, bgColor, post }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const candidateStatus = getCandidateStatus(detail.is_ready);

  const name = post?.full_name?.trim().split(' ');
  //Lấy chữ cuối của Tên (name.length - 1)
  const firstLetter = name?.[name.length - 1].charAt(0);

  const onCopy = (value, toastMsg) => {
    copyToClipboard(value);
    toast.info(toastMsg);
  };

  return (
    <LeftColumnWrapper>
      <ProfileWrapper>
        <ProfileContent>
          <Cover>
            <img
              className="avatar"
              src={detail?.avatar || Resources.images.defaultAvatar}
              alt="avatar"
            />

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

            <TimeDetail>
              <img alt="updated" src="/icons/potential-candidate-time.svg" />
              <span>
                {detail?.updated
                  ? toVnDate(detail?.updated)
                  : toVnDate(new Date())}
              </span>
            </TimeDetail>
          </ProfileDetail>
        </ProfileContent>
      </ProfileWrapper>

      <ContactWrapper>
        <ContactContent>
          <h3 className="contact-title">Liên hệ với tôi qua</h3>

          <Input
            label="Số điện thoại"
            value={detail.phone}
            verified
            onCopy={() => onCopy(detail.phone, 'Đã sao chép số điện thoại')}
            icon="/icons/phone-black.svg"
          />

          <Input
            label="Email"
            value={detail.email}
            onCopy={() => onCopy(detail.email, 'Đã sao chép email')}
            icon="/icons/email-black.svg"
          />

          {!detail.is_paid && (
            <>
              {totalView > 0 && (
                <TotalView>* Bạn có {totalView} lượt xem hồ sơ</TotalView>
              )}
            </>
          )}
        </ContactContent>
      </ContactWrapper>
    </LeftColumnWrapper>
  );
};

const RightColumnWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const RightColumnContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0px 16px 0px 16px;
  border-radius: 8px;
  background-color: #fff;

  .title {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
  }

  ${device.down.lg`
    padding: 0;
    border: none;
    gap: 8px;

    h3.title {
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }
  `}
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
    width: calc(50% - 24px);
  }

  ${device.down.lg`
    gap: 12px;
  `}
`;

const TextDisplayWrapper = styled.div`
  min-height: 45px;

  .label {
    margin-bottom: 4px;

    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000000;
  }

  .value {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  /* ${device.down.lg`
    border-bottom: solid 1px #ECEDEF;
  `} */
`;

const TagDisplayWrapper = styled.div`
  min-height: 47px;

  .label {
    margin-bottom: 4px;

    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
    color: #000000;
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

const TagItem = styled.div``;

const TextDisplay = ({ label, value }) => (
  <TextDisplayWrapper>
    <div className="label">{label}</div>
    <div className="value">{value}</div>
  </TextDisplayWrapper>
);

const TagDisplay = ({ label, values }) => (
  <TagDisplayWrapper>
    <div className="label">{label}</div>
    <div className="value">
      <TagItem>{values}</TagItem>
    </div>
  </TagDisplayWrapper>
);

const CompanyName = styled.div`
  font-size: 13px;
  font-weight: 700;
  line-height: 20px;
`;

export const RightColumn = ({
  detail,
  jobConfig,
  post,
  setValue,
  getValues,
  item,
  control,
  errors,
  statusCV,
  dataAI
}) => {
  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';
  const valueField = getValues('about');

  const [focused, setFocused] = useState(false);
  const refAbout = useRef(null);

  const onFocus = () => setFocused(true);
  const onBlur = () => {
    if (valueField === '') {
      setValue('about', dataAI);
    }
    setFocused(false);
  };

  useEffect(() => {
    if (focused) {
      refAbout?.current?.focus();
      const length = refAbout.current.value.length;
      refAbout.current.setSelectionRange(length, length);
      refAbout.current.scrollTop = refAbout.current.scrollHeight;
    }
  }, [refAbout, focused]);

  const jobTypes =
    detail.job_types?.map(i => getJobConfigValue('job_types', i)).join(', ') ||
    [];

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
      <Divider />
      <RightColumnContentWrapper>
        <span className="title">Thông tin cá nhân</span>

        <RightColumnContent>
          <Gender>
            <div className="item">
              <TextDisplay label="Giới tính" value={gender} />
            </div>

            <div className="item">
              <TextDisplay
                label="Độ tuổi"
                value={detail.age || CalculateAge(detail.birth_year)}
              />
            </div>
          </Gender>

          {education && (
            <TextDisplay label="Trình độ học vấn" value={education} />
          )}

          <TagDisplay label="Khu vực muốn làm việc" values={post.location} />

          {jobTypes && (
            <TagDisplay label="Ngành nghề ứng tuyển" values={jobTypes} />
          )}
        </RightColumnContent>
      </RightColumnContentWrapper>

      {showBenefit && (
        <>
          <Divider />
          <RightColumnContentWrapper>
            <span className="title">Mong muốn về công việc của tôi</span>

            <RightColumnContent>
              {constract_type && (
                <TextDisplay
                  label="Loại hình công việc"
                  value={constract_type}
                />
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
                  value={benefits.join(', ')}
                />
              )}
            </RightColumnContent>
          </RightColumnContentWrapper>
        </>
      )}

      {showExperience && (
        <>
          <Divider />
          <RightColumnContentWrapper>
            <span className="title">Kinh nghiệm làm việc của tôi</span>

            <RightColumnContent>
              {experience && (
                <TextDisplay
                  label="Tổng số năm kinh nghiệm"
                  value={experience}
                />
              )}

              {detail.skills && (
                <TextDisplay label="Mô tả năng lực" value={detail.skills} />
              )}

              {detail.has_experience && (
                <>
                  {detail.experiences &&
                    detail.experiences.map((item, index) => (
                      <Fragment key={index}>
                        {item.company_name && (
                          <CompanyName>
                            {index + 1}. {item.company_name}
                          </CompanyName>
                        )}

                        {(item.start_date || item.end_date) && (
                          <TextDisplay
                            label="Thời gian làm việc"
                            value={`${formatDate(
                              item.start_date,
                              'MM/yyyy'
                            )} - ${formatDate(item.end_date, 'MM/yyyy')}`}
                          />
                        )}

                        {item.position && (
                          <TextDisplay
                            label="Chức vụ"
                            value={getJobConfigValue(
                              'jobseeker_position',
                              item.position
                            )}
                          />
                        )}

                        {item.description && (
                          <TextDisplay
                            label="Công việc phụ trách chính"
                            value={item.description}
                          />
                        )}
                      </Fragment>
                    ))}
                </>
              )}
              {statusCV === Constant.status_cv.new &&
                detail.about &&
                dataAI && (
                  <>
                    <LabelContent>
                      <div className="content-label">
                        <span className="label-about">Mô tả bản thân</span>
                        {!focused && (
                          <span className="button-about" onClick={onFocus}>
                            Sửa nội dung
                          </span>
                        )}
                      </div>

                      {!focused && (
                        <span className="value-about">{valueField}</span>
                      )}
                    </LabelContent>
                  </>
                )}

              {focused && detail.about && dataAI && (
                <InputWrapper>
                  {!focused && <TextDisplay label="" value={valueField} />}
                  <Controller
                    name={item.name}
                    control={control}
                    render={({ field }) => (
                      <TextAreaWrapper isArea={true} focused={focused}>
                        {focused && (
                          <InputTextSub
                            error={!!errors[item.name]}
                            focused={focused}
                          >
                            {field.value.length}/{item.max_length}
                          </InputTextSub>
                        )}

                        <textarea
                          {...field}
                          className="mb-scroll-y"
                          maxLength={item.max_length}
                          ref={refAbout}
                          onBlur={onBlur}
                          aria-invalid={!!errors[item.name]}
                          rows={4}
                        />
                      </TextAreaWrapper>
                    )}
                  />
                </InputWrapper>
              )}
            </RightColumnContent>
          </RightColumnContentWrapper>
        </>
      )}
    </RightColumnWrapper>
  );
};

export const Loading = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  position: absolute;
  top: 0;
  z-index: 10;
`;

export const Buttons = styled.div`
  position: static;
  display: flex;
  gap: 16px;

  ${props =>
    props.isFixed &&
    css`
      position: fixed;
      bottom: 0;
      left: 0;
      padding: 8px 12px 28px;
      box-shadow: 0px 1px 4px 0px #00000033;
      margin: 0;
      background-color: #fff;
      width: 100%;
      z-index: 100;
    `}

  .default {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--gray30);
    display: flex;

    > img {
      margin: auto;
      width: 24px;
      height: 24px;
    }
  }
`;

export const Cover = styled.div`
  flex: none;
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

const TimeDetail = styled.div`
  gap: 4px;
  display: flex;
  font-size: 12px;
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 24px;
`;

const LabelContent = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;

  .content-label {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .label-about {
      margin-bottom: 4px;
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
      color: #000000;
    }
    .button-about {
      text-decoration: underline;
      cursor: pointer;
      color: #084ab9;
      font-size: 13px;
      font-weight: 400;
    }
  }

  .value-about {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    flex-wrap: wrap;
    width: 100%;
    word-wrap: break-word;
  }
`;
const StyledInput = styled.div`
  width: 100%;
  cursor: pointer;
  height: ${props => (props.isArea ? '120px' : '51px')};
  border: ${props => (props.focused ? '1px solid #dadcdf' : 'none')};
  border-radius: ${props => (props.focused ? '4px' : '0')};
  position: relative;
  background: #fff;
  transition: all 0.2s;
  position: relative;

  &[aria-invalid='true'] {
    border: 1px solid var(--state-negative);
    opacity: 1 !important;
  }

  > input.hidden-input {
    position: absolute;
    bottom: 0;
    left: 0;
    opacity: 0;
    pointer-events: none;
    width: 100%;
  }

  &.disable {
    cursor: not-allowed;
    border: 1px solid rgba(0, 0, 0, 0.05);
    background: #f4f3f6;
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    transition: background-color 5000s ease-in-out 0s;
  }

  ${props => (props.focused ? 'border-color: #52ABF4;' : '')}
  ${props => (props.error ? 'border-color: #C8152B;' : '')}
`;

const TextAreaWrapper = styled(StyledInput)`
  textarea {
    padding: 14px 0px 0px 16px;
    display: block;
    min-width: 0px;
    width: 100%;
    border: 0px;
    background: transparent;
    font-family: Arial;
    resize: none;
    font-size: 14px;
    color: #000;
    font-weight: 400;
    line-height: 150%;
    margin-top: 8px;
  }
`;

const InputTextSub = styled.span`
  position: absolute;
  right: 20px;
  top: 0;
  padding: 0 10px;
  background: #fff;
  border-radius: 4px;
  font-size: 12px;
  color: #b1b3b5;
  transform: translate(14px, -12px);
  transform-origin: left top;
  transition:
    color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
    max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
  z-index: 1;
  pointer-events: none;
  user-select: none;
  transition: all 0.2s;
  ${props => (props.focused ? 'color: #52ABF4;' : '')}
  ${props => (props.error ? 'color: #C8152B;' : '')}
`;

const DescriptionNote = styled.ul`
  position: absolute;
  top: 24px;
  left: 40px;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: #b1b3b5;
  /* margin-top: 16px; */
  transition: all 0s;
  pointer-events: none;
  ${props => (props.focused ? 'display: none;' : '')}
  ${props => (props.isHidden ? 'display: none;' : '')}
`;
