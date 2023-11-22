import {
  commonServices,
  filterServices,
  jobServices,
  jobseekerServices
} from '@/services';
import Modal from '../common/modal';
import { JobApplyInfo } from './info';
import { device } from '@/styles/break-points';
import { useEffect, useState } from 'react';
import { AddPasswordModal } from './sub-modal/add-password';
import { useAppContext } from '@/context';
import { ConfirmApplyExistInfoModal } from './sub-modal/confirm-apply-exist-info';
import { EditExistInfoModal } from './sub-modal/edit-exist-info';
import { toast } from 'react-toastify';
import { bodyOverflow } from '@/utils/common';
import { userAction } from '@/context/actions/user-action';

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
        company_id: detail.company_id || null,
        company_name: detail.company_name || null,
        salary: detail.price_display,
        location: detail.location
      });
    }
  }, [openApply, categoryConfig]);

  useEffect(() => {
    if (self) {
      checkApplied();
    } else {
      setOpenApply(true);
    }
  }, [self]);

  // Apply exist info modal k dùng Modal component nên cần kích hoạt overflow.
  useEffect(() => {
    bodyOverflow(openApplyExistInfo);
  }, [openApplyExistInfo]);

  const checkApplied = async () => {
    const checkApplyResp = await jobServices.checkApplied({
      recruiter_id: detail.user_id,
      classified_id: detail.id
    });
    if (checkApplyResp.success && !checkApplyResp.data.is_applied) {
      getJobSeeker();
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
    // Đã đăng nhập và có hồ sơ -> mở form xác nhận dùng hồ sơ đã có.
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
      setOpenApplyExistInfo(true);
      setOpenApply(false);
    } else {
      setOpenApply(true);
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
      company_id: detail.company_id || null,
      company_name: detail.company_name || null,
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
        <Modal
          isActive={openApply}
          setActive={setActive}
          mobileFull
          cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
          closeWhenClickOutside={false}
          renderContent={() => (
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
        <Modal
          isActive
          setActive={setActive}
          mobileFull={false}
          cssBody={`
          ${device.up.sm`
            max-width: 522px;
          `}
        `}
          alignCenter={true}
          renderContent={() => (
            <AddPasswordModal
              setActive={setActive}
              data={dataPassword}
              dispatch={dispatch}
            />
          )}
        />
      )}
    </>
  );
};

export default JobApply;
