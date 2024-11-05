import { jobServices } from '@/services';
import { useRouter } from 'next/router';
import React, { Fragment, useEffect, useState } from 'react';
import {
  CallButton,
  CandidateDetailWrapper,
  CandidateInfo,
  CandidateInfoWrapper,
  HeaderTitle,
  HideMobileView,
  InfoContent,
  InfoDetailItemWrapper,
  InfoDetailWrapper,
  InfoTitleWrapper,
  Loading,
  ModalFooter,
  PhoneIcon,
  StatusCandidateWrapper,
  StatusItem,
  TagsWrapper,
  Title,
  TitleStyle,
  WrapperCandidate
} from './style';
import { Badge, FullName, ImageWrapper, RenderDate } from '../style';
import {
  copyToClipboard,
  formatDate,
  getCandidateCoverLetter,
  getCandidateLocationDetail,
  getCandidatesLocation,
  getCoverBackgroundColor,
  readSalary
} from '@/utils/common';
import { useAppContext } from '@/context';
import { toast } from 'react-toastify';
import { BackIcon } from '../modal/modal-password/style';
import { CompanyName } from '@/components/candidate-detail/style';
import { GoodCandidateBadge } from '../views/style';
import { getCandidateGA } from '@/utils/ga';
import { userAction } from '@/context/actions/user-action';
import { LineHR } from '@/components/common';
import { AvatarBackground } from '@/components/candidates-listing/sidebar-detail/style';
import { Resources } from '@/resources';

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

const CandidateDetailContent = ({ jobConfig, self, citiesConfig }) => {
  const router = useRouter();
  const { query } = router;

  const id = query.id;

  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const [statusId, setStatusId] = useState(1);
  const [candidateDetail, setCandidateDetail] = useState({});
  const [isDisable, setIsDisable] = useState(false);
  const [activeCopyPhone, setActiveCopyPhone] = useState(false);
  const [loading, setLoading] = useState(true);

  const location = getCandidatesLocation(
    candidateDetail.jobseeker?.locations,
    citiesConfig
  );

  const locations = getCandidateLocationDetail(
    candidateDetail.jobseeker?.locations,
    citiesConfig
  );

  const getJobConfigValue = (name, value) =>
    jobConfig[name]?.find(v => v.id == value)?.name || '';

  const jobTypes = candidateDetail.jobseeker?.job_types?.map(j =>
    getJobConfigValue('job_types', j)
  );

  useEffect(() => {
    if (router.isReady) {
      getDetailRecruiter(id);
    }
  }, [id]);

  //** Functions */
  const getDetailRecruiter = async id => {
    const resp = await jobServices.getCandidateDetail({ id });
    if (resp.success) {
      const result = resp.data;
      trackingViewCandidate(result);

      if (!result.is_read) {
        updateRead();
      }
      setCandidateDetail(result);
      setStatusId(result.status_id);
      setLoading(false);
    } else {
      toast.error(resp.error?.message);
      setLoading(false);
    }
  };

  const trackingViewCandidate = detail => {
    dataLayer.push({
      event: 'view_candidate',
      ...getCandidateGA(detail.jobseeker, citiesConfig)
    });
  };

  const trackingCallCandidate = () => {
    dataLayer.push({
      event: 'click_call_candidate',
      ...getCandidateGA(candidateDetail.jobseeker, citiesConfig)
    });
  };

  const updateRead = async () => {
    const params = {
      id: query.id,
      recruiter_id: self?.id
    };

    const resp = await jobServices.updateRead(params);
    if (resp.success) {
      getBadge();
    }
  };

  const getBadge = async () => {
    const resp = await jobServices.getUnread();
    if (resp.success) {
      dispatch({
        type: userAction.SET_UNREAD,
        payload: { data: resp.data.total }
      });
    }
  };

  const updateStatus = async id => {
    setIsDisable(true);
    setStatusId(id);

    const params = {
      id: query.id,
      recruiter_id: self.id,
      status_id: id
    };
    const resp = await jobServices.updateStatus(params);
    if (resp.success) {
      toast.success('Đã thay đổi trạng thái hồ sơ');
      setTimeout(() => {
        setIsDisable(false);
      }, 300);
    }
  };

  const getDataFromJobConfig = name => {
    let item = jobConfig[name]?.find(
      ele => ele.id == candidateDetail.jobseeker?.[name]
    )?.name;
    return item;
  };

  const getPosition = (name, value) => {
    let item = jobConfig[name]?.find(ele => ele.id == value)?.name;
    return item;
  };

  const getContractType = name => {
    let item = jobConfig[name]?.find(
      ele => ele.id == candidateDetail.jobseeker?.contract_type
    )?.name;

    return item;
  };

  const copyPhoneNumber = phone => {
    copyToClipboard(phone);
    setActiveCopyPhone(true);
    setTimeout(() => {
      setActiveCopyPhone(false);
    }, 500);
  };

  const onBack = () => {
    if (history.length === 1) {
      router.push(Resources.pages.manageCandidates);
    } else {
      router.back();
    }
  };

  const bgColor = getCoverBackgroundColor(candidateDetail?.jobseeker?.user_id);

  if (loading) {
    return (
      <Loading>
        <div className="block-spinner"></div>
      </Loading>
    );
  }

  let benefits = [];
  if (Array.isArray(candidateDetail.jobseeker?.benefit_ids)) {
    benefits = candidateDetail.jobseeker?.benefit_ids?.map(b =>
      getJobConfigValue('benefits', b)
    );
  }

  return (
    <CandidateDetailWrapper>
      <HideMobileView>
        <HeaderTitle>
          <BackIcon type="button" onClick={onBack} />
          <Title>Quản lý ứng viên</Title>
          <div></div>
        </HeaderTitle>

        <LineHR />
      </HideMobileView>

      <WrapperCandidate>
        <CandidateInfoWrapper>
          <ImageWrapper>
            {candidateDetail.jobseeker?.avatar ? (
              <img
                className="avatar"
                src={candidateDetail.jobseeker.avatar}
                alt="avatar"
              />
            ) : (
              <AvatarBackground bgColor={bgColor}>
                <span>
                  {getCandidateCoverLetter(
                    candidateDetail.jobseeker?.full_name
                  )}
                </span>
              </AvatarBackground>
            )}

            {candidateDetail.jobseeker?.is_satisfied && (
              <GoodCandidateBadge>
                <img src="/icons/good-candidate.svg" alt="" />
                <span>Hồ sơ tốt</span>
              </GoodCandidateBadge>
            )}
          </ImageWrapper>

          <CandidateInfo>
            <FullName>{candidateDetail.jobseeker?.full_name}</FullName>
            <Badge item={candidateDetail.jobseeker} />
            <RenderDate
              item={candidateDetail.jobseeker}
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
              onClick={() => updateStatus(item.id)}
            >
              <span className="circle" color={item.bgr}></span>
              <span className="title">{item.name}</span>
            </StatusItem>
          ))}
        </StatusCandidateWrapper>
        <InfoDetailWrapper>
          <TitleStyle>Liên hệ với tôi qua</TitleStyle>

          <InfoDetailItemWrapper>
            <InfoTitleWrapper verified={candidateDetail.is_verified}>
              <span className="title">Số điện thoại</span>
              <span className="verified">
                {candidateDetail.is_verified ? 'Đã xác thực' : 'Chưa xác thực'}
              </span>
            </InfoTitleWrapper>
            <InfoContent>
              <span className="content">
                {candidateDetail.jobseeker?.phone}
              </span>
              <span
                className="icon"
                onClick={() =>
                  copyPhoneNumber(candidateDetail.jobseeker?.phone)
                }
              >
                {activeCopyPhone && <span className="tips"></span>}
              </span>
            </InfoContent>
            <LineHR />
          </InfoDetailItemWrapper>

          {candidateDetail.jobseeker?.email && (
            <InfoDetailItemWrapper>
              <InfoTitleWrapper>
                <span className="title">Email</span>
              </InfoTitleWrapper>
              <InfoContent>
                <span className="content">
                  {candidateDetail.jobseeker?.email}
                </span>
              </InfoContent>
              <LineHR />
            </InfoDetailItemWrapper>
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
              <span className="content">{`${candidateDetail.jobseeker?.age} tuổi`}</span>
            </InfoContent>
            <LineHR />
          </InfoDetailItemWrapper>

          <InfoDetailItemWrapper>
            <InfoTitleWrapper>
              <span className="title">Trình độ học vấn</span>
            </InfoTitleWrapper>
            <InfoContent>
              <span className="content">
                {getJobConfigValue(
                  'education',
                  candidateDetail.jobseeker?.education
                )}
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

        {!candidateDetail.jobseeker?.contract_type &&
        !candidateDetail.jobseeker?.salary &&
        benefits.length === 0 ? (
          ''
        ) : (
          <InfoDetailWrapper>
            <TitleStyle>Mong muốn về công việc của tôi</TitleStyle>

            {candidateDetail.jobseeker?.contract_type > 0 && (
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

            {candidateDetail.jobseeker?.salary > 0 && (
              <InfoDetailItemWrapper>
                <InfoTitleWrapper>
                  <span className="title">Mức lương mong muốn</span>
                </InfoTitleWrapper>
                <InfoContent>
                  <span className="content">
                    {readSalary(candidateDetail.jobseeker?.salary)}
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

        {candidateDetail.jobseeker?.has_experience && (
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

              {candidateDetail.jobseeker?.skills && (
                <InfoDetailItemWrapper>
                  <InfoTitleWrapper>
                    <span className="title">Mô tả năng lực</span>
                  </InfoTitleWrapper>
                  <InfoContent>
                    <span className="content">
                      {candidateDetail.jobseeker?.skills}
                    </span>
                  </InfoContent>
                  <LineHR />
                </InfoDetailItemWrapper>
              )}
              {candidateDetail.jobseeker?.experiences &&
                candidateDetail.jobseeker?.experiences.map((item, index) => (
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
                          <span className="title">
                            Công việc phụ trách chính
                          </span>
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

      {isMobile && (
        <ModalFooter>
          <CallButton onClick={trackingCallCandidate}>
            <PhoneIcon />
            <a href={`tel:${candidateDetail.jobseeker?.phone}`}>Gọi ngay</a>
          </CallButton>
        </ModalFooter>
      )}
    </CandidateDetailWrapper>
  );
};

export default CandidateDetailContent;
