import {
  TagItem,
  TimelineContainer,
  TimelineDot,
  TimelineWrapper,
  ValueContainer
} from '@/components/candidate-detail/style';
import { device } from '@/styles/break-points';
import {
  formatDate,
  getCandidateLocationDetail,
  getCandidatesLocation,
  readSalary
} from '@/utils/common';
import { Fragment, useEffect, useRef } from 'react';
import styled, { css } from 'styled-components';

export const DetailWrapper = styled.div`
  border-radius: 4px;
  border: 1px solid #dadcdf;
  flex: 1;
  position: sticky;
  top: 12px;
  height: fit-content;
  min-height: 300px;
`;

export const ContactBlock = styled.div`
  padding: 12px;
  box-shadow: 0px 1px 4px 0px #00000033;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ProfileContent = styled.div`
  display: flex;
  gap: 12px;

  .avatar {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    position: relative;

    img.avatar {
      min-width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .contact-info {
    width: calc(100% - 100px - 16px);
    display: flex;
    flex-direction: column;
    gap: 8px;

    .full-name {
      display: flex;
      gap: 8px;
      align-items: center;

      a {
        font-size: 15px;
        font-weight: 700;
        line-height: 23px;
        color: #000000;
        max-width: 280px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;

        &:hover {
          text-decoration: underline;
        }
      }

      span.view {
        font-size: 13px;
        font-weight: 400;
        line-height: 20px;
        color: var(--gray70);
      }
    }

    .input {
      display: flex;
      gap: 8px;
    }
  }
`;

export const ContactContent = styled.div`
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

export const GoodCandidateBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  background: #5e89d1;
  bottom: 4px;
  gap: 4px;
  padding: 1px 7px;
  left: 6px;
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

const ContactInput = styled.div`
  width: 50%;

  .label {
    display: flex;
    gap: 4px;
    margin-bottom: 4px;
    align-items: center;

    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;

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

    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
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

export const LockInput = ({ locked, verified, label, value, onCopy, icon }) => {
  if (!locked && !value) return null;
  return (
    <ContactInput locked={locked}>
      {/* <div className="label">
        <span>{label}</span>
        {verified && <span className="verified">Đã xác thực</span>}
      </div> */}

      {locked ? (
        <div className="locked">
          <img alt="" src="/icons/locked.svg" width={24} height={24} />
          <span>Mua hồ sơ để mở khóa</span>
        </div>
      ) : (
        <div className="unlocked">
          <div className="input" onClick={onCopy}>
            <img src={icon} alt="" width={24} height={24} />
            <span>{value}</span>
          </div>
        </div>
      )}
    </ContactInput>
  );
};

export const ContactButton = styled.div`
  display: flex;
  gap: 16px;

  button.favorite {
    border-radius: 8px;
    border: solid 1px var(--default);
    width: 40px;
    height: 40px;
    flex: none;
    background-color: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MainInfoWrapper = styled.div`
  padding: 16px 12px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: 564px;
`;

const MainInfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  h3.title {
    font-size: 18px;
    font-weight: 700;
    line-height: 27px;
    color: #000;
  }
`;

const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ecedef;
  flex: none;
`;

const Gender = styled.div`
  display: flex;
  flex-flow: row wrap;
  column-gap: 24px;

  .item {
    width: calc(30% - 24px);
  }
`;

const TextDisplayWrapper = styled.div`
  min-height: 10px;

  .label {
    margin-bottom: 4px;

    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #000000;
  }

  .value {
    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
    white-space: pre-wrap;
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

const TagDisplayWrapper = styled.div`
  min-height: 47px;

  .label {
    margin-bottom: 4px;

    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
    color: #000000;
  }

  .value {
    display: flex;
    flex-flow: row wrap;

    font-size: 15px;
    font-weight: 400;
    line-height: 22.5px;
  }
`;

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

const CompanyName = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
`;

export const MainInfo = ({ detail, citiesConfig, jobConfig }) => {
  const infoRef = useRef(null);

  useEffect(() => {
    if (detail.user_id > 0 && infoRef.current) {
      infoRef.current.scrollTop = 0;
    }
  }, [detail]);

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
    <MainInfoWrapper className="mb-scroll-y" ref={infoRef}>
      <MainInfoBlock>
        <h3 className="title">Thông tin cá nhân của tôi</h3>

        <Gender>
          <div className="item">
            <TextDisplay label="Giới tính" value={gender} />
          </div>

          <div className="item">
            <TextDisplay label="Độ tuổi" value={`${detail.age} tuổi`} />
          </div>
        </Gender>

        {education && (
          <TextDisplay label="Trình độ học vấn" value={education} />
        )}

        {detail.locations?.length > 0 && (
          <TagDisplay label="Khu vực muốn làm việc" string={locationName} />
        )}

        <TagDisplay label="Ngành nghề ứng tuyển" values={jobTypes} />
      </MainInfoBlock>

      {showBenefit && (
        <>
          <Divider />
          <MainInfoBlock>
            <h3 className="title">Mong muốn về công việc của tôi</h3>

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
          </MainInfoBlock>
        </>
      )}

      {showExperience && (
        <>
          <Divider />
          <MainInfoBlock>
            <h3 className="title">Kinh nghiệm làm việc</h3>

            {experience && (
              <TextDisplay label="Tổng số năm kinh nghiệm" value={experience} />
            )}

            {detail.skills && (
              <TextDisplay label="Giới thiệu bản thân" value={detail.skills} />
            )}

            {detail.has_experience && (
              <>
                {detail.experiences?.length > 0 &&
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
          </MainInfoBlock>
        </>
      )}
    </MainInfoWrapper>
  );
};

export const AvatarBackground = styled.div`
  background-color: ${props => props.bgColor};
  width: 80px;
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  ${props =>
    props?.isCandidateListing &&
    css`
      border-radius: 50%;
      width: 140px;
      height: 140px;
    `}

  span {
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    color: #ffffff;
  }
`;

export const JobStatusContent = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

export const JobStatus = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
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
      font-size: 12px;
      line-height: 18px;
    }
  `}
`;

export const Loading = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 4px;

  position: absolute;
  top: 0;
  z-index: 10;
  opacity: 0.2;
  background-color: #00000024;
`;
