import {
  AutoApplyJobWrapper,
  AutoApplyTitle,
  CardInfo,
  CardInfoWrapper,
  CardJobTypes,
  CardTitle,
  Content,
  Profile,
  UpdateField
} from './style';
import { Resources } from '@/resources';

import { Switch } from '../common/form';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { toast } from 'react-toastify';
import { useAppContext } from '@/context';
import { jobseekerServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import { useRouter } from 'next/navigation';

const InfoAutoApplyPopup = dynamic(
  () => import('../common/auto-apply/info-auto-apply'),
  {
    ssr: false
  }
);
const EmailPopup = dynamic(() => import('../common/auto-apply/email-popup'), {
  ssr: false
});
const TurnOffPopup = dynamic(
  () => import('../common/auto-apply/turn-off-popup'),
  {
    ssr: false
  }
);
export const JobseekerBox = ({
  authorized,
  jobseeker = {},
  jobConfig = {},
  citiesConfig = {},
  unauthorizedContent,
  noneJobseekerContent,
  contentStyle,
  isListing = false,
  isMenuMobile = false,
  sourceCode
}) => {
  const [isOpenInfoAutoApply, setIsOpenInfoAutoApply] = useState(false);
  const [isOpenEmailPopup, setIsOpenEmailPopup] = useState(false);
  const [isOpenTurnOffPopup, setIsOpenTurnOffPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const defaultAvatar = '/images/default-avatar.png';
  const avatar = jobseeker?.avatar || defaultAvatar;

  const {
    state: {
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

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
        ? isJobTypeDelete || isUpdateLocation
          ? `${Resources.pages.jobseeker}#open_edit=1`
          : Resources.pages.jobseeker
        : `${Resources.pages.createJobseeker}?is_reader=true`;
    router.push(redirect);
  };

  const jobTypes =
    jobseeker?.job_types.map(
      i => jobConfig?.job_types?.find(j => j.id === i)?.name || ''
    ) || [];

  const isJobTypeDelete = jobseeker?.is_job_type_delete;
  const isUpdateLocation = jobseeker?.locations?.length <= 1;

  const handleAutoApply = async email => {
    setLoading(true);
    if (!jobseeker?.apply_auto) {
      const res = await jobseekerServices.autoApply({
        apply_auto: true,
        email: email,
        off_reason: '',
        source_code: sourceCode
      });

      if (res.success) {
        await reloadJobseeker();
        toast.success('Bật tính năng tự động ứng tuyển thành công');
      } else {
        if (res?.error?.code == 'email_is_required') {
          setIsOpenEmailPopup(true);
        } else {
          toast.error(res?.error?.message);
        }
      }
    } else {
      // bật popup chọn lý do tắt tự động ứng tuyển
      setIsOpenTurnOffPopup(true);
    }
    setLoading(false);
  };

  const reloadJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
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
              {isUpdateLocation && isJobTypeDelete ? null : (
                <img alt="" src="/icons/job-icon-grey.svg" />
              )}

              <span className={isJobTypeDelete ? 'update' : 'job-type'}>
                {isJobTypeDelete ? (
                  <>
                    {isJobTypeDelete && !isUpdateLocation && (
                      <span className="error">
                        Cần cập nhật ngành nghề <span className="icon" />
                      </span>
                    )}
                    {isJobTypeDelete && isUpdateLocation && (
                      <span className="error">
                        <img alt="" src="/icons/16/lineal-error.svg" />
                        Cần cập nhật thông tin ngành nghề, quận/huyện
                      </span>
                    )}
                  </>
                ) : (
                  jobTypes.join(', ')
                )}
              </span>
            </CardJobTypes>
          </CardInfo>
        </CardInfoWrapper>
      </div>
      {!isJobTypeDelete && isUpdateLocation && (
        <UpdateField onClick={onClickCard}>
          <span className="icon" /> Cần cập nhật thông tin quận/huyện
        </UpdateField>
      )}
      {!isMenuMobile && (
        <AutoApplyJobWrapper>
          <AutoApplyTitle>
            <img
              src="/icons/24/i-blue.svg"
              alt=""
              width={24}
              height={24}
              onClick={() => !isJobTypeDelete && setIsOpenInfoAutoApply(true)}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="title">Tự động ứng tuyển</span>
              {jobseeker &&
                jobseeker?.apply_auto &&
                jobseeker?.expired_message && (
                  <span className="sub-title">
                    {jobseeker?.expired_message}
                  </span>
                )}
            </div>
          </AutoApplyTitle>

          <Switch
            checked={jobseeker?.apply_auto}
            $isSmall
            onChange={() =>
              !isJobTypeDelete && !loading && handleAutoApply(jobseeker?.email)
            }
            $isAutoApply={true}
            isDisable={isJobTypeDelete}
          />
        </AutoApplyJobWrapper>
      )}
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
      {isOpenInfoAutoApply && !isJobTypeDelete && (
        <InfoAutoApplyPopup
          onClose={() => setIsOpenInfoAutoApply(false)}
          jobseeker={jobseeker}
          sourceCode={sourceCode}
        />
      )}
      {isOpenEmailPopup && (
        <EmailPopup
          onClose={() => setIsOpenEmailPopup(false)}
          sourceCode={sourceCode}
        />
      )}
      {isOpenTurnOffPopup && (
        <TurnOffPopup
          onClose={() => {
            setIsOpenTurnOffPopup(false);
          }}
          jobseeker={jobseeker}
          sourceCode={sourceCode}
        />
      )}
    </Content>
  );
};
