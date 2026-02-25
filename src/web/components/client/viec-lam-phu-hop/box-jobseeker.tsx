import { IconContent } from '@/components/common/button/icon/icon-content';
import { Switch } from '@/components/common/form';
import { EditInfoModal } from '@/components/common/jobseeker/edit-info';
import PopupWarningStatus from '@/components/common/jobseeker/profile/warning-status';
import { ProfileStatus } from '@/components/jobseeker-box/style';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
import { Constant } from '@/resources';
import { jobseekerServices } from '@/services';
import { getCandidateStatus } from '@/utils/common';
import { pushDataLayer } from '@/utils/data-layer';
import { getJobTypes } from '@/utils/job-types';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const EmailPopup = dynamic(
  () => import('@/components/common/auto-apply/email-popup'),
  {
    ssr: false
  }
);
const TurnOffPopup = dynamic(
  () => import('@/components/common/auto-apply/turn-off-popup'),
  {
    ssr: false
  }
);

const InfoAutoApplyPopup = dynamic(
  () => import('@/components/common/auto-apply/info-auto-apply'),
  {
    ssr: false
  }
);

const defaultAvatar = '/images/default-avatar.png';
const sourceCode = 'vln-listing';
const BoxJobseekerJobSuitable = ({
  getSuggestCV
}: {
  getSuggestCV: Function;
}) => {
  const {
    state: {
      common: {
        commonData: { cities, jobConfig }
      },
      user: { self, jobseeker }
    },
    dispatch
  } = useAppContext();

  const [isOpenInfoAutoApply, setIsOpenInfoAutoApply] = useState(false);
  const [isOpenEmailPopup, setIsOpenEmailPopup] = useState(false);
  const [isOpenTurnOffPopup, setIsOpenTurnOffPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openWarning, setOpenWarning] = useState(false);
  const candidateStatus = getCandidateStatus(jobseeker?.is_ready, true);
  const avatar = jobseeker?.avatar || defaultAvatar;
  const [openEdit, setOpenEdit] = useState(false);
  const [openTooltip, setOpenTooltip] = useState(false);

  useEffect(() => {
    if (openTooltip && jobseeker?.publish) {
      const timer = setTimeout(() => {
        setOpenTooltip(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [openTooltip, jobseeker?.publish]);

  const getJobConfigValue = (name: string, id: number) => {
    const items = jobConfig[name];
    if (items) {
      return items.find((i: { id: number }) => i.id === id)?.name || '';
    }
    return '';
  };
  const getJobsName = getJobTypes(jobConfig?.job_types, jobseeker?.job_types);
  const experience = getJobConfigValue('experience', jobseeker?.experience);
  const gender = getJobConfigValue('gender', jobseeker?.gender);

  const isJobTypeDelete = jobseeker?.is_job_type_delete;

  const handleAutoApply = async (email: string) => {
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

  const onChangePublish = () => {
    if (jobseeker.process_state === Constant.reviewStatus.rejected) {
      setOpenWarning(true);
    } else {
      onToggleStatus();
    }
  };
  const onToggleStatus = async () => {
    const resp = await jobseekerServices.changeStatus({
      user_id: jobseeker.user_id,
      publish: !jobseeker.publish
    });
    if (resp.success) {
      reloadJobseeker();
      toast.success(resp.data.message);
    } else {
      toast.error(resp?.error?.message);
    }
  };

  const onClickEdit = () => {
    setOpenEdit(true);
    pushDataLayer({
      event: 'edit_profile',
      user_id: self?.id ?? null
    });
  };

  const JobStatus = ({
    icon,
    color,
    name
  }: {
    icon: string;
    color: string;
    name: string;
  }) => {
    return (
      <div className="h-[22px] flex items-center gap-1 py-[2px]">
        <div
          className="w-4 h-4 bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${icon})` }}
        />

        <span
          className="text-xs font-normal leading-[18px]"
          style={{ color: color }}
        >
          {name}
        </span>
      </div>
    );
  };

  const Info = ({ label, value }: { label: string; value: string }) => (
    <div className="flex flex-col gap-1">
      <span className="text-[#454749] text-sm font-bold">{label}</span>
      <span className="text-[#000] text-sm font-normal">{value}</span>
    </div>
  );

  const onCloseAndReload = async () => {
    setOpenEdit(false);
    reloadJobseeker();
    await getSuggestCV(0, true, true);
  };

  return (
    <>
      {jobseeker ? (
        <>
          <div className="w-full  bg-white rounded-2xl max-lg:rounded-none  shadow-sm overflow-hidden">
            <div className="h-[40px] bg-[#DDF2F7]" />
            <div className="w-full flex flex-col max-lg:flex-row gap-1 ">
              <div className="relative flex flex-col max-lg:flex-row max-lg:gap-6 px-4 max-lg:pr-0 -mt-8 max-lg:items-start">
                <div className="relative w-[90px] h-[86px] max-lg:h-[100px] max-lg:left-[-10px] flex justify-center  mx-auto max-lg:mx-0 rounded-full border-4 border-white overflow-hidden bg-white max-lg:top-[14px]">
                  <Image
                    src={avatar}
                    width={88}
                    height={88}
                    alt={avatar}
                    className="object-cover w-[80px] h-[80px]  relative top-[6px] rounded-full z-[1] max-lg:top-[15px]"
                  />
                </div>

                <div className="flex justify-center mt-1 max-lg:items-start max-lg:hidden">
                  <ProfileStatus jobseeker={jobseeker} />
                </div>
              </div>

              <div className="flex flex-col max-lg:items-start text-center mt-3 px-4 max-lg:mt-1 max-lg:px-0">
                <div className="text-[18px] font-bold text-[#000] leading-[27px] max-lg:text-base">
                  {jobseeker.full_name}
                </div>
                <div className="w-full flex items-start lg:hidden">
                  <ProfileStatus jobseeker={jobseeker} />
                </div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {jobseeker.publish ? (
                    <JobStatus
                      icon={candidateStatus?.icon || ''}
                      color={candidateStatus?.color || ''}
                      name={candidateStatus?.name || ''}
                    />
                  ) : (
                    <JobStatus
                      icon="/icons/candidate-not-publish.svg"
                      color="#BF1D28"
                      name="Chưa muốn tìm việc"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="w-full px-4 pb-4">
              <div className="flex-1 flex justify-between items-center py-6 border-b border-solid border-[#E4E8EA] relative">
                <div className="flex justify-center items-center gap-1 ">
                  <IconContent
                    icon="/icons/24/i-blue.svg"
                    size={24}
                    onClick={() => setOpenTooltip(!openTooltip)}
                    className="cursor-pointer"
                  />
                  <div className="text-[#000] text-sm font-normal">
                    Bạn đang tìm việc?
                  </div>
                </div>

                <Switch
                  checked={jobseeker?.publish || false}
                  isSmall
                  onChange={onChangePublish}
                />

                {openTooltip && (
                  <div className="absolute w-[177px] p-[6px] rounded bg-[#001018] text-center text-white text-xs bottom-[56px] right-0 md:left-auto md:right-0 before:content-[''] before:absolute before:pointer-events-none before:w-0 before:h-0 before:border-[8px] before:border-transparent before:top-full before:left-1/2 before:-translate-x-1/2 before:border-t-[#001018] xs:before:left-[90%]">
                    Tắt hồ sơ nếu bạn không còn nhu cầu tìm việc
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-4 py-4">
                <div className="flex items-center justify-between text-[18px] font-bold text-[#000] leading-[27px] max-lg:text-base">
                  <span>Thông tin hồ sơ</span>
                  <IconContent
                    icon="/icons/20/edit.svg"
                    size={20}
                    className="cursor-pointer"
                    onClick={() => setOpenEdit(true)}
                  />
                </div>
                <div className="flex items-center gap-[64px]">
                  {gender && <Info label="Giới tính" value={gender} />}
                  <Info label="Độ tuổi" value={`${jobseeker.age} tuổi`} />
                </div>

                {jobseeker.education && (
                  <Info
                    label="Trình độ học vấn"
                    value={getJobConfigValue('education', jobseeker.education)}
                  />
                )}

                {getJobsName && (
                  <Info label="Ngành nghề ứng tuyển" value={getJobsName} />
                )}
                {experience && (
                  <Info label="Kinh nghiệm làm việc" value={experience} />
                )}
              </div>

              <div className="flex-1 flex justify-between items-center pt-3 border-t border-solid border-[#E4E8EA]">
                <div className="flex justify-center items-center gap-1 ">
                  <IconContent
                    icon="/icons/24/i-blue.svg"
                    size={24}
                    onClick={() => setIsOpenInfoAutoApply(true)}
                    className="cursor-pointer"
                  />
                  <div className="text-[#000] text-sm font-normal">
                    Tự động ứng tuyển
                  </div>
                </div>

                <Switch
                  checked={jobseeker?.apply_auto}
                  $isSmall
                  onChange={() =>
                    !isJobTypeDelete &&
                    !loading &&
                    handleAutoApply(jobseeker?.email)
                  }
                  $isAutoApply={true}
                  isDisable={isJobTypeDelete}
                  bgColor="#084ab9"
                />
              </div>
              {jobseeker &&
                jobseeker?.apply_auto &&
                jobseeker?.expired_message && (
                  <span className="text-[10px] text-[#64646d] ml-[28px]">
                    {jobseeker?.expired_message}
                  </span>
                )}
            </div>
          </div>
        </>
      ) : null}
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
      {openEdit && (
        <EditInfoModal
          onClose={() => {
            setOpenEdit(false);
          }}
          onCloseAndReload={onCloseAndReload}
          jobConfig={jobConfig}
          jobseeker={jobseeker}
          self={self}
          dispatch={dispatch}
          openEdit={openEdit}
          citiesConfig={cities}
        />
      )}

      {openWarning && (
        <PopupWarningStatus
          setOpenWarning={setOpenWarning}
          onEdit={onClickEdit}
        />
      )}
    </>
  );
};
export default BoxJobseekerJobSuitable;
