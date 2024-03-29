import { LineHR } from '@/components/common/split-line';
import { Badge, RenderDate } from '@/components/dashboard/candidates/style';
import { GoodCandidateBadge } from '@/components/dashboard/candidates/views/style';
import { device, size } from '@/styles/break-points';
import {
  copyToClipboard,
  formatDate,
  getCandidateLocationDetail,
  getCandidatesLocation,
  getCoverBackgroundColor
} from '@/utils/common';
import { Fragment, useState } from 'react';
import styled, { css } from 'styled-components';

const status = [
  {
    id: 2,
    code: 'wait',
    name: 'Chờ liên hệ',
    bgr: '#4644AF'
  },
  {
    id: 3,
    code: 'contact',
    name: 'Đã liên hệ',
    bgr: '#078959'
  },
  {
    id: 4,
    code: 'nomatch',
    name: 'Không phù hợp',
    bgr: '#BF1D28'
  }
];

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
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

const WrapperCandidate = styled.div`
  position: relative;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: ${size.lg}px) {
    margin-bottom: 74px;
  }
`;

const CandidateInfoWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 8px;
`;

const ImageWrapper = styled.div`
  width: 80px;
  height: 80px;
  position: relative;
  flex: none;

  img.avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
  }

  ${device.down.lg`
    img.avatar {
      border-radius: 4px;
    }
  `}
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

const CandidateInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: calc(100% - 88px);
`;

const FullName = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 21px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StatusCandidateWrapper = styled.div`
  width: 100%;
  display: flex;
  gap: 8px;
`;

const StatusItem = styled.div`
  border: 1px solid #ecedef;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 4px 8px;
  cursor: pointer;
  width: max-content;
  white-space: nowrap;

  .circle {
    background-color: ${props => props.color && props.color};
    border-radius: 50%;
    width: 12px;
    height: 12px;
  }

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #64646d;
  }

  &.active {
    border: 1px solid ${props => props.color};
  }
`;

const InfoDetailWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TitleStyle = styled.div`
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
`;

const InfoDetailItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2;
`;

const InfoTitleWrapper = styled.div`
  display: flex;
  gap: 4px;

  .title {
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    color: #808089;
  }

  .verified {
    font-size: 10px;
    font-weight: 400;
    line-height: 15px;
    background-color: ${props => (props.verified ? '#078959' : '#BF1D28')};
    color: #fff;
    border-radius: 4px;
    padding: 0 4px;
    height: 15px;
    text-align: center;
  }
`;

const InfoContent = styled.div`
  display: flex;
  gap: 4px;
  position: relative;

  .content {
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
  }

  .icon {
    background: url('/icons/copy.svg') center no-repeat;
    width: 16px;
    height: 16px;
    cursor: pointer;
    position: relative;
  }

  .tips {
    &::after {
      content: 'Đã sao chép';
      position: absolute;
      top: -30px;
      right: -100px;
      padding: 6px 8px;
      font-size: 12px;
      background-color: #078959;
      border-radius: 8px;
      width: max-content;
      font-size: 13px;
      color: #fff;
    }
  }
`;

const TagsWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  width: 100%;

  .tag-item {
    padding: 2px 8px;
    border-radius: 4px;
    background-color: #dcf4fd;
    font-size: 14px;
    font-weight: 400;
    line-height: 21px;
    color: #000000;
  }
`;

const CompanyName = styled.div`
  font-size: 13px;
  font-weight: 700;
  line-height: 20px;
`;

const TotalView = styled.div`
  font-size: 12px;
  font-style: italic;
  font-weight: 400;
  line-height: 18px;
  color: #084ab9;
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
      flex: none;
      width: 100%;
      display: flex;
      gap: 4px;
      justify-content: space-between;

      font-size: 14px;
      font-weight: 400;
      line-height: 21px;
      color: #000;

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

const Input = ({ locked, verified, label, value, onCopy }) => {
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
          <InputDivider />
        </div>
      )}
    </ContactInput>
  );
};

export const BodyPopupCandidateApplied = ({
  detail,
  self,
  citiesConfig,
  jobConfig,
  updateStatus,
  statusId,
  totalView
}) => {
  //------------------Effects-------------------------

  //------------------Functions-------------------------
  const location = getCandidatesLocation(
    detail.jobseeker?.locations,
    citiesConfig
  );

  const locations = getCandidateLocationDetail(
    detail.jobseeker?.locations,
    citiesConfig
  );

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(v => v.id == value)?.name || '';

  const jobTypes = detail.jobseeker?.job_types?.map(j =>
    getJobConfigValue('job_types', j)
  );

  const getDataFromJobConfig = name => {
    let item = jobConfig[name]?.find(
      ele => ele.id == detail.jobseeker?.[name]
    )?.name;
    return item;
  };

  const getPosition = (name, value) => {
    let item = jobConfig[name]?.find(ele => ele.id == value)?.name;
    return item;
  };

  const getContractType = name => {
    let item = jobConfig[name]?.find(
      ele => ele.id == detail.jobseeker?.contract_type
    )?.name;

    return item;
  };

  const onCopy = (value, toastMsg) => {
    copyToClipboard(value);
    toast.info(toastMsg);
  };

  const name = detail?.jobseeker?.full_name?.trim().split(' ');
  const firstLetter = name?.[name.length - 1].charAt(0);
  const bgColor = getCoverBackgroundColor(detail?.jobseeker?.user_id);

  let benefits = [];
  if (Array.isArray(detail.jobseeker?.benefit_ids)) {
    benefits = detail.jobseeker?.benefit_ids?.map(b =>
      getJobConfigValue('benefits', b)
    );
  }

  return (
    <WrapperCandidate>
      <CandidateInfoWrapper>
        <ImageWrapper>
          {detail.jobseeker?.avatar ? (
            <img
              className="avatar"
              src={detail.jobseeker.avatar}
              alt="avatar"
            />
          ) : (
            <AvatarBackground bgColor={bgColor}>
              <span>{firstLetter?.toUpperCase()}</span>
            </AvatarBackground>
          )}

          {detail.jobseeker?.is_satisfied && (
            <GoodCandidateBadge>
              <img src="/icons/good-candidate.svg" alt="" />
              <span>Hồ sơ tốt</span>
            </GoodCandidateBadge>
          )}
        </ImageWrapper>

        <CandidateInfo>
          <FullName>{detail.jobseeker?.full_name}</FullName>
          <Badge item={detail.jobseeker} />
          <RenderDate
            item={detail.jobseeker}
            location={location}
            isFillIcon={true}
          />
        </CandidateInfo>
      </CandidateInfoWrapper>
      <StatusCandidateWrapper>
        {status.map(item => (
          <StatusItem
            key={item.id}
            color={item.bgr}
            className={statusId == item.id && 'active'}
            onClick={() => updateStatus(item.id, self?.id, detail.id)}
          >
            <span className="circle" color={item.bgr}></span>
            <span className="title">{item.name}</span>
          </StatusItem>
        ))}
      </StatusCandidateWrapper>
      <InfoDetailWrapper>
        <TitleStyle>Liên hệ với tôi qua</TitleStyle>

        <Input
          label="Số điện thoại"
          value={detail.phone}
          locked={!detail.is_paid}
          verified
          onCopy={() => onCopy(detail.phone, 'Đã sao chép số điện thoại')}
        />

        <Input
          label="Email"
          value={detail.email}
          locked={!detail.is_paid}
          onCopy={() => onCopy(detail.email, 'Đã sao chép email')}
        />

        {!detail.is_paid && (
          <>
            {totalView > 0 && (
              <TotalView>* Bạn có {totalView} lượt xem hồ sơ</TotalView>
            )}
          </>
        )}
      </InfoDetailWrapper>
      <InfoDetailWrapper>
        <TitleStyle>Thông tin cá nhân của tôi</TitleStyle>
        <InfoDetailItemWrapper>
          <InfoTitleWrapper>
            <span className="title">Giới tính</span>
          </InfoTitleWrapper>
          <InfoContent>
            <span className="content">{getDataFromJobConfig('gender')}</span>
          </InfoContent>
          <LineHR />
        </InfoDetailItemWrapper>
        <InfoDetailItemWrapper>
          <InfoTitleWrapper>
            <span className="title">Độ tuổi</span>
          </InfoTitleWrapper>
          <InfoContent>
            <span className="content">{`${detail.jobseeker?.age} tuổi`}</span>
          </InfoContent>
          <LineHR />
        </InfoDetailItemWrapper>

        <InfoDetailItemWrapper>
          <InfoTitleWrapper>
            <span className="title">Trình độ học vấn</span>
          </InfoTitleWrapper>
          <InfoContent>
            <span className="content">
              {getJobConfigValue('education', detail.jobseeker?.education)}
            </span>
          </InfoContent>
          <LineHR />
        </InfoDetailItemWrapper>

        <InfoDetailItemWrapper>
          <InfoTitleWrapper>
            <span className="title">Khu vực muốn làm việc</span>
          </InfoTitleWrapper>
          <TagsWrapper>
            {locations?.map(item => (
              <span key={item} className="tag-item">
                {item}
              </span>
            ))}
          </TagsWrapper>
        </InfoDetailItemWrapper>

        <InfoDetailItemWrapper>
          <InfoTitleWrapper>
            <span className="title">Ngành nghề ứng tuyển</span>
          </InfoTitleWrapper>
          <TagsWrapper>
            {jobTypes?.map(item => (
              <span key={item} className="tag-item">
                {item}
              </span>
            ))}
          </TagsWrapper>
        </InfoDetailItemWrapper>
      </InfoDetailWrapper>

      {!detail.jobseeker?.contract_type &&
      !detail.jobseeker?.salary &&
      benefits.length === 0 ? (
        ''
      ) : (
        <InfoDetailWrapper>
          <TitleStyle>Mong muốn về công việc của tôi</TitleStyle>

          {detail.jobseeker?.contract_type > 0 && (
            <InfoDetailItemWrapper>
              <InfoTitleWrapper>
                <span className="title">Loại hình công việc</span>
              </InfoTitleWrapper>
              <InfoContent>
                <span className="content">
                  {getContractType('job_contract_type')}
                </span>
              </InfoContent>
              <LineHR />
            </InfoDetailItemWrapper>
          )}

          {detail.jobseeker?.salary > 0 && (
            <InfoDetailItemWrapper>
              <InfoTitleWrapper>
                <span className="title">Mức lương mong muốn</span>
              </InfoTitleWrapper>
              <InfoContent>
                <span className="content">
                  {readSalary(detail.jobseeker?.salary)}
                </span>
              </InfoContent>
              <LineHR />
            </InfoDetailItemWrapper>
          )}

          {benefits.length > 0 && (
            <InfoDetailItemWrapper>
              <InfoTitleWrapper>
                <span className="title">Quyền lợi mong muốn</span>
              </InfoTitleWrapper>
              <InfoContent>
                <span className="content">{benefits.join(', ')}</span>
              </InfoContent>
              <LineHR />
            </InfoDetailItemWrapper>
          )}
        </InfoDetailWrapper>
      )}

      {detail.jobseeker?.has_experience && (
        <>
          <InfoDetailWrapper>
            <TitleStyle>Kinh nghiệm làm việc của tôi</TitleStyle>

            <InfoDetailItemWrapper>
              <InfoTitleWrapper>
                <span className="title">Tổng số năm kinh nghiệm</span>
              </InfoTitleWrapper>
              <InfoContent>
                <span className="content">
                  {getDataFromJobConfig('experience')}
                </span>
              </InfoContent>
              <LineHR />
            </InfoDetailItemWrapper>

            {detail.jobseeker?.skills && (
              <InfoDetailItemWrapper>
                <InfoTitleWrapper>
                  <span className="title">Mô tả năng lực</span>
                </InfoTitleWrapper>
                <InfoContent>
                  <span className="content">{detail.jobseeker?.skills}</span>
                </InfoContent>
                <LineHR />
              </InfoDetailItemWrapper>
            )}
            {detail.jobseeker?.experiences &&
              detail.jobseeker?.experiences.map((item, index) => (
                <Fragment key={index}>
                  <InfoDetailItemWrapper>
                    {item.company_name && (
                      <CompanyName>
                        {index + 1}. {item.company_name}
                      </CompanyName>
                    )}

                    {(item.start_date || item.end_date) && (
                      <>
                        <InfoTitleWrapper>
                          <span className="title">Thời gian làm việc</span>
                        </InfoTitleWrapper>
                        <InfoContent>
                          <span className="content">
                            {formatDate(item.start_date, 'MM/yyyy')} -{' '}
                            {formatDate(item.end_date, 'MM/yyyy')}
                          </span>
                        </InfoContent>
                        <LineHR />
                      </>
                    )}
                  </InfoDetailItemWrapper>

                  {item.position && (
                    <InfoDetailItemWrapper>
                      <InfoTitleWrapper>
                        <span className="title">Chức vụ</span>
                      </InfoTitleWrapper>
                      <InfoContent>
                        <span className="content">
                          {getPosition('jobseeker_position', item.position)}
                        </span>
                      </InfoContent>
                      <LineHR />
                    </InfoDetailItemWrapper>
                  )}

                  {item.description && (
                    <InfoDetailItemWrapper>
                      <InfoTitleWrapper>
                        <span className="title">Công việc phụ trách chính</span>
                      </InfoTitleWrapper>
                      <InfoContent>
                        <span className="content">{item.description}</span>
                      </InfoContent>
                      <LineHR />
                    </InfoDetailItemWrapper>
                  )}
                </Fragment>
              ))}
          </InfoDetailWrapper>
        </>
      )}
    </WrapperCandidate>
  );
};
