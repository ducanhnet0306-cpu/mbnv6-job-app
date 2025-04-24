import {
  AutoApplyJobWrapper,
  AutoApplyTitle,
  CardInfo,
  CardInfoWrapper,
  CardJobTypes,
  CardTitle,
  Content,
  Profile
} from './style';
import { Resources } from '@/resources';
import { useRouter } from 'next/router';
import { Switch } from '../common/form';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import RecommendAutoApply from '../common/auto-apply/recommend-auto-apply';
import { useAppContext } from '@/context';

const InfoAutoApplyPopup = dynamic(
  () => import('../common/auto-apply/info-auto-apply'),
  {
    ssr: false
  }
);
const EmailPopup = dynamic(() => import('../common/auto-apply/email-popup'), {
  ssr: false
});

const ErrorSpan = styled.span`
  font-size: 12px;
  color: var(--state-negative);

  .link {
    color: #084ab9;
    text-decoration: underline;
    cursor: pointer;
  }
`;

export const JobseekerBox = ({
  authorized,
  jobseeker = {},
  jobConfig = {},
  citiesConfig = {},
  unauthorizedContent,
  noneJobseekerContent,
  contentStyle,
  isListing = false
}) => {
  const [isOpenInfoAutoApply, setIsOpenInfoAutoApply] = useState(false);
  const [isOpenEmailPopup, setIsOpenEmailPopup] = useState(false);
  const [email, setEmail] = useState('');
  const [isAutoApply, setIsAutoApply] = useState(jobseeker?.auto_apply);
  const [isRecommendAutoApply, setIsRecommendAutoApply] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const router = useRouter();

  const defaultAvatar = '/images/default-avatar.png';
  const avatar = jobseeker?.avatar || defaultAvatar;

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  useEffect(() => {
    if (jobseeker?.auto_apply) {
      setIsAutoApply(jobseeker?.auto_apply);
    }
  }, [jobseeker]);

  useEffect(() => {
    if (
      isMobile &&
      jobseeker &&
      !jobseeker?.auto_apply &&
      isRecommendAutoApply &&
      isListing
    ) {
      scrollToId();
    }
  }, [isMobile, jobseeker, jobseeker?.auto_apply]);

  const scrollToId = () => {
    const targetElement = document.getElementById('jobseeker-box');
    if (targetElement) {
      window.scrollTo({
        top: 480,
        behavior: 'smooth'
      });
    }
  };

  const onClickCard = () => {
    const redirect =
      authorized && jobseeker
        ? Resources.pages.jobseeker
        : Resources.pages.createJobseeker;
    router.push(redirect);
  };

  const jobTypes =
    jobseeker?.job_types.map(
      i => jobConfig?.job_types?.find(j => j.id === i)?.name || ''
    ) || [];

  const handleAutoApply = async email => {
    if (!jobseeker?.auto_apply) {
      const res = await otpServices.send({
        auto_apply: true,
        email: email,
        off_reason: ''
      });

      if (res.success) {
        toast.success('Bật tính năng tự động ứng tuyển thành công');
      } else {
        if (res?.error?.code == 'email_invalid') {
          setIsOpenEmailPopup(true);
        } else {
          toast.error(res?.error?.message);
        }
      }
    } else {
      // bật popup chọn lý do tắt tự động ứng tuyển
    }
  };

  const renderHasJobseeker = () => (
    <div>
      <div onClick={onClickCard} style={{ cursor: 'pointer' }}>
        <CardTitle>
          <div className="title">Hồ sơ xin việc</div>
          <span className="view-button" />
        </CardTitle>

        {/* <ProfileStatus jobseeker={jobseeker} /> */}

        <CardInfoWrapper>
          <img src={avatar} alt="" width={48} height={48} />
          <CardInfo>
            <span className="title">{jobseeker?.full_name}</span>
            <CardJobTypes>
              <img alt="" src="/icons/job-icon-grey.svg" />
              <span className="job-types">{jobTypes.join(', ')}</span>
            </CardJobTypes>
          </CardInfo>
        </CardInfoWrapper>
      </div>

      <AutoApplyJobWrapper>
        <AutoApplyTitle>
          <img
            src="/icons/24/i-blue.svg"
            alt=""
            width={24}
            height={24}
            onClick={() => setIsOpenInfoAutoApply(!isOpenInfoAutoApply)}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="title">Tự động ứng tuyển</span>
            <span className="sub-title">Cần bật lại sau 7 ngày ()</span>
          </div>
        </AutoApplyTitle>

        <Switch
          checked={false}
          isSmall
          onChange={() => handleAutoApply(email)}
          isAutoApply={true}
        />
        {jobseeker &&
          !jobseeker?.auto_apply &&
          isRecommendAutoApply &&
          isListing && (
            <RecommendAutoApply
              top="64px"
              right="12px"
              setActive={setIsRecommendAutoApply}
            />
          )}
      </AutoApplyJobWrapper>
    </div>
  );

  const renderContent = () => {
    if (authorized) {
      return jobseeker ? renderHasJobseeker() : noneJobseekerContent;
    }

    return unauthorizedContent;
  };

  return (
    <Content style={contentStyle}>
      <Profile id="jobseeker-box">{renderContent()}</Profile>
      {isOpenInfoAutoApply && (
        <InfoAutoApplyPopup
          onClose={() => setIsOpenInfoAutoApply(false)}
          jobseeker={jobseeker}
        />
      )}
      {isOpenEmailPopup && (
        <EmailPopup
          onClose={() => setIsOpenEmailPopup(false)}
          setEmail={setEmail}
        />
      )}
    </Content>
  );
};
