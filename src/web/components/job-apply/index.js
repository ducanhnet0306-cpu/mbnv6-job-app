import {
  commonServices,
  filterServices,
  jobServices,
  jobseekerServices
} from '@/services';
import { useEffect, useState } from 'react';
import { AddPasswordModal } from './sub-modal/add-password';
import { useAppContext } from '@/context';
import { ConfirmApplyExistInfoModal } from './sub-modal/confirm-apply-exist-info';
import { EditExistInfoModal } from './sub-modal/edit-exist-info';
import { toast } from 'react-toastify';
import { bodyOverflow } from '@/utils/common';
import { userAction } from '@/context/actions/user-action';
import WarningInvalidInfoModal from '../post-detail/warning-invalid-info-modal';
import { JobApplyInfoAI } from './info-ai';
import { Constant } from '@/resources';
import { JobApplyInfo } from './info';

const allowAI = process.env.NEXT_PUBLIC_IS_SANDBOX === 'true';

const JobApply = ({ setActive, detail, categoryConfig, citiesConfig }) => {
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [openApply, setOpenApply] = useState(false);
  const [jobConfig, setJobConfig] = useState({});
  const [filterConfig, setFilterConfig] = useState({});
  const [openAddPassword, setOpenAddPassword] = useState(false);
  const [dataPassword, setDataPassword] = useState(null);
  const [openApplyExistInfo, setOpenApplyExistInfo] = useState(false);
  const [openEditInfo, setOpenEditInfo] = useState(false);
  const [jobseeker, setJobseeker] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openWarnInvalidProfile, setOpenWarnInvalidProfile] = useState(false);
  const [jobseekerStatus, setJobseekerStatus] = useState(
    Constant.status_cv.new
  );

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }

    if (Object.keys(filterConfig).length === 0) {
      getFilterConfig();
    }
  }, []);

  useEffect(() => {
    if (openApply && categoryConfig) {
      dataLayer.push({
        event: 'form_view',
        post_id: detail.id,
        post_category: categoryConfig[detail.category_id]?.name || null,
        post_category2: categoryConfig[detail.subcategory_id]?.name || null,
        company_id: detail.business?.user_id || null,
        company_name: detail.business?.name || null,
        salary: detail.price_display,
        location: detail.location
      });
    }
  }, [openApply, categoryConfig]);

  useEffect(() => {
    if (self) {
      checkCanApply();
    } else {
      setOpenApply(true);
    }
  }, [self]);

  const checkCanApply = async () => {
    const jobseeker = await getJobSeeker();

    // Kiểm tra tài khoản được phép ứng tuyển khi hồ sơ vi phạm/chờ duyệt.
    if (jobseeker?.allow_apply === false) {
      setOpenWarnInvalidProfile(true);
      setOpenApply(false);
    } else {
      await checkApplied(jobseeker);
    }
  };

  const checkApplied = async jobseeker => {
    const checkApplyResp = await jobServices.checkApplied({
      recruiter_id: detail.user_id,
      classified_id: detail.id
    });
    if (checkApplyResp.success && !checkApplyResp.data.is_applied) {
      // Đã đăng nhập và có hồ sơ -> mở form xác nhận dùng hồ sơ đã có.
      // Bổ sung thêm file check hiện form sau khi xác thực số điện thoại
      if (allowAI) {
        if (jobseeker && jobseekerStatus === Constant.status_cv.new) {
          setOpenApplyExistInfo(true);
          setOpenApply(false);
          setJobseekerStatus(Constant.status_cv.old);
        } else {
          setOpenApply(true);
        }
      } else {
        if (jobseeker) {
          setOpenApplyExistInfo(true);
          setOpenApply(false);
        } else {
          setOpenApply(true);
        }
      }
    } else {
      const msg =
        checkApplyResp.error.message ||
        'Bạn đã ứng tuyển tin đăng này trước đó';
      toast.info(msg);
      setActive(false);
    }
  };

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
      return resp.data;
    } else {
      return null;
    }
  };

  const successCallback = async () => {
    await reloadJobseeker();

    if (dataPassword) {
      setOpenApply(false);
      setOpenAddPassword(true);
    } else {
      setActive(false);
    }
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

  const getJobConfig = async () => {
    const res = await commonServices.getJobConfig();
    if (res.success) {
      setJobConfig(res.data);
    }
  };

  const getFilterConfig = async () => {
    const resp = await filterServices.getFilterConfig();
    if (resp.success) {
      setFilterConfig(resp.data);
    }
  };

  const onApplyJob = async data => {
    setLoading(true);

    let applyParams = {
      ...data,
      classified_id: detail.id,
      recruiter_id: detail.user_id,
      user_id: self.id
    };

    const resp = await jobServices.jobApply(applyParams);
    if (resp.success) {
      pushApplySuccessGA(data);
      toast.success(resp.data.message);
      await reloadJobseeker();
      setActive(false);
    } else {
      toast.error(resp.error.message);
    }

    setLoading(false);
  };

  const getJobConfigValue = (key, id) =>
    jobConfig[key]?.find(i => i.id === id)?.name || '';

  const pushApplySuccessGA = data => {
    const item = {
      event: 'apply_success',
      post_id: detail.id,
      post_category: categoryConfig[detail.category_id]?.name || null,
      post_category2: categoryConfig[detail.subcategory_id]?.name || null,
      company_id: detail.business?.user_id || null,
      company_name: detail.business?.name || null,
      salary: detail.price_display,
      location: detail.location,
      experience: getJobConfigValue('experience', data.experience),
      study: getJobConfigValue('education', data.education)
    };
    dataLayer.push(item);
  };

  return (
    <>
      {openApply && (
        <>
          {allowAI ? (
            <JobApplyInfoAI
              onClose={() => setActive(false)}
              successCallback={successCallback}
              detail={detail}
              jobConfig={jobConfig}
              setDataAddPassword={setDataPassword}
              dispatch={dispatch}
              filterConfig={filterConfig}
              pushApplySuccessGA={pushApplySuccessGA}
              citiesConfig={citiesConfig}
              setJobseekerStatus={setJobseekerStatus}
              jobseekerStatus={jobseekerStatus}
              onApplyExistInfo={data => {
                onApplyJob(data);
              }}
              jobseeker={jobseeker}
            />
          ) : (
            <JobApplyInfo
              onClose={() => setActive(false)}
              successCallback={successCallback}
              detail={detail}
              jobConfig={jobConfig}
              setDataAddPassword={setDataPassword}
              self={self}
              dispatch={dispatch}
              filterConfig={filterConfig}
              pushApplySuccessGA={pushApplySuccessGA}
            />
          )}
        </>
      )}

      {openApplyExistInfo && (
        <ConfirmApplyExistInfoModal
          onClose={() => {
            setOpenApplyExistInfo(false);
            bodyOverflow(false);
            setActive(false);
          }}
          onApplyJob={onApplyJob}
          onOpenEditInfo={() => setOpenEditInfo(true)}
          jobseeker={jobseeker}
          openApplyExistInfo={openApplyExistInfo}
          citiesConfig={citiesConfig}
          jobConfig={jobConfig}
        />
      )}

      {openEditInfo && (
        <EditExistInfoModal
          onClose={() => setOpenEditInfo(false)}
          jobConfig={jobConfig}
          detail={detail}
          onApply={data => {
            setOpenApplyExistInfo(false);
            onApplyJob(data);
          }}
          jobseeker={jobseeker}
          openEditInfo={openEditInfo}
          loading={loading}
          categoryConfig={categoryConfig}
        />
      )}

      {openAddPassword && (
        <AddPasswordModal
          setActive={setActive}
          data={dataPassword}
          dispatch={dispatch}
        />
      )}

      {openWarnInvalidProfile && (
        <WarningInvalidInfoModal onClose={() => setActive(false)} />
      )}
    </>
  );
};

export default JobApply;
