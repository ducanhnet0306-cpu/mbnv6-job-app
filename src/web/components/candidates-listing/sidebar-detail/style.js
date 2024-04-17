import { device } from '@/styles/break-points';
import {
  formatDate,
  getCandidateLocationDetail,
  readSalary
} from '@/utils/common';
import { Fragment } from 'react';
import styled from 'styled-components';

export const DetailWrapper = styled.div`
  border-radius: 4px;
  border: 1px solid #dadcdf;
  flex: 1;
  position: sticky;
  top: 12px;
  height: fit-content;
`;

export const ContactBlock = styled.div`
  padding: 12px;
  box-shadow: 0px 1px 4px 0px #00000033;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ContactContent = styled.div`
  display: flex;
  gap: 16px;

  .avatar {
    width: 100px;
    height: 100px;
    border-radius: 4px;
    position: relative;

    img.avatar {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .contact-info {
    width: calc(100% - 100px - 16px);
    display: flex;
    flex-direction: column;
    gap: 16px;

    .full-name {
      display: flex;
      justify-content: space-between;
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

export const GoodCandidateBadge = styled.div`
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

    img {
      width: 16px;
      height: 16px;
    }
  }

  .unlocked {
    height: 40px;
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
      color: #000;

      border-bottom: solid 1px var(--gray30);
      white-space: nowrap;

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

export const LockInput = ({ locked, verified, label, value, onCopy }) => {
  if (!locked && !value) return null;
  return (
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
  gap: 24px;
  max-height: 564px;
`;

const MainInfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3.title {
    font-size: 15px;
    font-weight: 700;
    line-height: 23px;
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
    width: calc(50% - 24px);
  }
`;

const TextDisplayWrapper = styled.div`
  min-height: 45px;

  .label {
    margin-bottom: 4px;

    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
  }

  .value {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  ${device.down.lg`
    border-bottom: solid 1px #ECEDEF;
  `}
`;

const TextDisplay = ({ label, value }) => (
  <TextDisplayWrapper>
    <div className="label">{label}</div>
    <div className="value">{value}</div>
  </TextDisplayWrapper>
);

const TagDisplayWrapper = styled.div`
  min-height: 47px;

  .label {
    margin-bottom: 4px;

    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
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

const TagItem = styled.div`
  padding: 2px 8px;
  border-radius: 4px;
  background-color: #dcf4fd;
`;

const TagDisplay = ({ label, values }) => (
  <TagDisplayWrapper>
    <div className="label">{label}</div>
    <div className="value">
      {values?.map(v => (
        <Fragment key={v}>{v && <TagItem>{v}</TagItem>}</Fragment>
      ))}
    </div>
  </TagDisplayWrapper>
);

const CompanyName = styled.div`
  font-size: 13px;
  font-weight: 700;
  line-height: 20px;
`;

export const MainInfo = ({ detail, citiesConfig, jobConfig }) => {
  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(i => i.id === value)?.name || '';

  const jobTypes =
    detail.job_types?.map(i => getJobConfigValue('job_types', i)) || [];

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
    <MainInfoWrapper className="mb-scroll-y">
      <MainInfoBlock>
        <h3 className="title">Thông tin cá nhân</h3>
        <Divider />

        <Gender>
          <div className="item">
            <TextDisplay label="Giới tính" value={gender} />
          </div>

          <div className="item">
            <TextDisplay label="Độ tuổi" value={detail.age} />
          </div>
        </Gender>

        {education && (
          <TextDisplay label="Trình độ học vấn" value={education} />
        )}

        {detail.locations?.length > 0 && (
          <TagDisplay
            label="Khu vực muốn làm việc"
            values={getCandidateLocationDetail(detail.locations, citiesConfig)}
          />
        )}

        <TagDisplay label="Ngành nghề ứng tuyển" values={jobTypes} />
      </MainInfoBlock>

      {showBenefit && (
        <>
          <MainInfoBlock>
            <h3 className="title">Mong muốn về công việc của tôi</h3>
            <Divider />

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
                value={benefits.join(', ')}
              />
            )}
          </MainInfoBlock>
        </>
      )}

      {showExperience && (
        <>
          <MainInfoBlock>
            <h3 className="title">Kinh nghiệm làm việc của tôi</h3>
            <Divider />

            {experience && (
              <TextDisplay label="Tổng số năm kinh nghiệm" value={experience} />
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
          </MainInfoBlock>
        </>
      )}
    </MainInfoWrapper>
  );
};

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

export const AvatarBackground = styled.div`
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

export const JobStatus = styled.div`
  height: 24px;
  display: flex;
  gap: 4px;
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
  opacity: 0.3;
  background-color: #000;
`;
