import { jobServices } from '@/services';
import { useRouter } from 'next/router';
import React, { Fragment, useEffect, useState } from 'react';
import {
  CallButton,
  CandidateDetailWrapper,
  HeaderTitle,
  HideMobileView,
  InfoContent,
  InfoDetailItemWrapper,
  InfoDetailWrapper,
  InfoTitleWrapper,
  PhoneIcon,
  StatusCandidateWrapper,
  StatusItem,
  TagsWrapper,
  Title,
  TitleStyle,
  WrapperCandidate
} from './style';
import { LineHR } from '@/components/layout/header/header-top/header-search/search-detail/style';
import {
  Badge,
  CandidateInfo,
  CandidateInfoWrapper,
  FullName,
  ImageWrapper,
  RenderDate
} from '../style';
import { Resources } from '@/resources';
import {
  getCandidateLocationDetail,
  getCandidatesLocation,
  getCandidateStatus,
  readSalary
} from '@/utils/common';
import { useAppContext } from '@/context';
import { toast } from 'react-toastify';
import { BackIcon } from '../modal/modal-password/style';
import { CompanyName } from '@/components/candidate-detail/style';
import { ModalFooter } from '@/components/common/modal';
import { GoodCandidateBadge } from '../views/style';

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

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const avatar = Resources.images.defaultAvatar;

  const [statusId, setStatusId] = useState(1);
  const [candidateDetail, setCandidateDetail] = useState([]);
  const [isDisable, setIsDisable] = useState(false);
  const [activeCopyPhone, setActiveCopyPhone] = useState(false);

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

  //** Effects */
  useEffect(() => {
    if (self?.id) {
      getDetailRecruiter(query.id);
    }
  }, [self]);

  //** Functions */
  const getDetailRecruiter = async id => {
    const resp = await jobServices.getAppliedDetail(id);
    if (resp.success) {
      const result = resp.data;
      trackingViewCandidate(result);

      if (!result.is_read) {
        updateRead();
      }
      setCandidateDetail(result);
      setStatusId(result.status_id);
    }
  };

  const getCity = locations => {
    let location = '';

    if (locations && locations.length > 0) {
      const city = citiesConfig[locations[0]];
      if (city) {
        location =
          city.parent === 0 ? city.name : citiesConfig[city.parent]?.name || '';
      }
    }

    return location;
  };

  const trackingViewCandidate = detail => {
    const jobseeker = detail.jobseeker || {};
    let location = getCity(jobseeker.locations);

    dataLayer.push({
      event: 'view_candidate',
      profile_id: detail.user_id,
      location,
      profile_status: getCandidateStatus(jobseeker.is_ready, true).name
    });
  };

  const trackingCallCandidate = () => {
    const jobseeker = candidateDetail.jobseeker || {};
    dataLayer.push({
      event: 'click_call_candidate',
      profile_id: candidateDetail.user_id,
      location: getCity(jobseeker?.locations),
      profile_status: getCandidateStatus(jobseeker?.is_ready, true).name
    });
  };

  const trackingChatCandidate = () => {
    const jobseeker = candidateDetail.jobseeker || {};
    dataLayer.push({
      event: 'click_chat_candidate',
      profile_id: candidateDetail.user_id,
      location: getCity(jobseeker?.locations),
      profile_status: getCandidateStatus(jobseeker?.is_ready, true).name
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
    navigator.clipboard.writeText(phone);
    setActiveCopyPhone(true);
    setTimeout(() => {
      setActiveCopyPhone(false);
    }, 500);
  };

  const onBack = () => {
    router.back();
  };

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

      <WrapperCandidate className="mb-scroll-y">
        <CandidateInfoWrapper>
          <ImageWrapper>
            <img src={avatar} className="avatar" alt="" />

            {candidateDetail.jobseeker?.is_satisfied && (
              <GoodCandidateBadge>
                <img src="/icons/good-candidate.svg" />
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
                  <span className="title">Số năm kinh nghiệm</span>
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
                              {item.start_date} - {item.end_date}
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
          {/* TODO: Tracking chat candidate khi thêm button Nhắn tin. */}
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
