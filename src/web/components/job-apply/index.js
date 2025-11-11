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
import { getDetailListingGA } from '@/utils/ga';
import { Constant } from '@/resources';

const JobApply = ({
  setActive,
  detail,
  categoryConfig,
  citiesConfig,
  onOpenAutoApply
}) => {
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [openNewForm, setOpenNewForm] = useState(false);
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
    if (categoryConfig) {
      const data = getDetailListingGA(detail, categoryConfig);
      dataLayer.push({ event: 'form_view', ...data });
    }
  }, [categoryConfig]);

  useEffect(() => {
    if (self) {
      checkCanApply();
    } else {
      setOpenNewForm(true);
    }
  }, [self]);

  const checkCanApply = async () => {
    const jobseeker = await getJobSeeker();

    // Kiểm tra tài khoản được phép ứng tuyển khi hồ sơ vi phạm/chờ duyệt.
    if (jobseeker?.allow_apply === false) {
      setOpenWarnInvalidProfile(true);
      setOpenNewForm(false);
    } else {
      // Đã đăng nhập và có hồ sơ -> mở form xác nhận dùng hồ sơ đã có.
      // Bổ sung thêm file check hiện form sau khi xác thực số điện thoại
      if (jobseeker && jobseekerStatus === Constant.status_cv.new) {
        setOpenApplyExistInfo(true);
        setOpenNewForm(false);
        setJobseekerStatus(Constant.status_cv.old);
      } else {
        setOpenNewForm(true);
      }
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
      setOpenNewForm(false);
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
    const jobseeker = await getJobSeeker();
    let applyParams = {
      ...data,
      classified_id: detail.id,
      recruiter_id: detail.user_id,
      user_id: self.id
    };
    if (data?.cities) {
      applyParams = {
        ...applyParams,
        locations: [...data.cities, ...data.districts]
      };
    }
    delete applyParams?.cities;
    delete applyParams?.districts;

    const resp = await jobServices.jobApply(applyParams);
    if (resp.success) {
      pushApplySuccessGA(data);
      toast.success(resp.data.message);
      await reloadJobseeker();
      setActive(false);
      if (!jobseeker.auto_apply) {
        onOpenAutoApply();
      }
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
      study: getJobConfigValue('education', data.education),
      job_types: categoryConfig[detail.job_types[0]]?.name
    };
    dataLayer.push(item);
  };

  const onOpenCreateNewInfo = () => {
    setOpenNewForm(true);
    setOpenApplyExistInfo(false);
    bodyOverflow(false);
  };

  return (
    <>
      {openNewForm && (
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
          onOpenCreateNewInfo={onOpenCreateNewInfo}
        />
      )}

      {openEditInfo && (
        <EditExistInfoModal
          onClose={() => setOpenEditInfo(false)}
          jobConfig={jobConfig}
          detail={detail}
          onApply={data => {
            onApplyJob(data);
          }}
          jobseeker={jobseeker}
          openEditInfo={openEditInfo}
          loading={loading}
          categoryConfig={categoryConfig}
          citiesConfig={citiesConfig}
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
