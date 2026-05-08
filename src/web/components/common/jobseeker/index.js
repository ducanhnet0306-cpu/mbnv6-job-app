import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import { BackgroundLinear, PageContainer } from './style';
import JobseekerProfile from './profile';
import {
  classifiedServices,
  commonServices,
  jobseekerServices
} from '@/services';
import { ViewProfileModal } from './view-profile';
import SimilarJob from './similar-job';
import Applied from './applied';
import { EditInfoModal } from './edit-info';
import { ResetPasswordModal } from './reset-password';
import { Constant, Resources } from '@/resources';

import {
  AccountContainer,
  AccountContentWrapper,
  AccountNavigator,
  AccountWrapper
} from '@/components/account/style';
import AccountInfoSidebar from '@/components/account/account-info/sidebar';
import { userAction } from '@/context/actions/user-action';
import styled from 'styled-components';
import { device } from '@/styles/break-points';
import queryString from 'query-string';
import PerformanceAndAutoApply from './performance-and-auto-apply';
import dynamic from 'next/dynamic';
import LoginPopup from '../login-popup';
import { gaPageView } from '@/utils/ga-pageview';
import { usePathname, useRouter } from 'next/navigation';

const InfoAutoApplyPopup = dynamic(
  () => import('../auto-apply/info-auto-apply'),
  {
    ssr: false
  }
);
const TurnOffPopup = dynamic(() => import('../auto-apply/turn-off-popup'), {
  ssr: false
});

const AccountContentMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 16px;
  width: calc(100% - 300px - 24px);

  ${device.down.md`
    margin-top: 0;
    width: 100%;
    display: block;
  `}
`;

const limit = 6;

const Jobseeker = props => {
  const { citiesConfig = {}, menuConfig = {}, config } = props;
  const {
    state: {
      user: { authorized, self, jobseeker, authType, loadingJobseeker },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const router = useRouter();
  const pathname = usePathname();

  const [openAddPassword, setOpenAddPassword] = useState(false);
  const [dataResetPassword, setDataResetPassword] = useState(null);
  const [similar, setSimilar] = useState();
  const [openView, setOpenView] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [jobConfig, setJobConfig] = useState({});
  const [totalApplied, setTotalApplied] = useState(0);
  const [returnUrl, setReturnUrl] = useState('');
  const [isOpenEmailPopup, setIsOpenEmailPopup] = useState(false);
  const [isOpenTurnOffPopup, setIsOpenTurnOffPopup] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [step, setStep] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (!self) return;
    gaPageView('Candidate-Profile', null, self);
  }, [self]);

  useEffect(() => {
    if (jobseeker) {
      getSimilar();
    }
  }, [jobseeker]);

  useEffect(() => {
    if (!jobseeker && !loadingJobseeker) {
      router.replace(`${Resources.pages.createJobseeker}?is_reader=true`);
    }
  }, [jobseeker, loadingJobseeker]);

  useEffect(() => {
    if (authorized) {
      getJobConfig();
    }
  }, [authorized]);

  // Cờ này để tắt popup giới thiệu ứng tuyển tự động
  // Chỉ hiện 1 lần trong phiên đăng nhập của user
  useEffect(() => {
    return () => {
      sessionStorage.setItem(Constant.storageKey.hidden_auto_apply, true);
    };
  }, []);

  useEffect(() => {
    if (self) {
      const dataResetPassword = storage.getCache(
        Constant.storageKey.data_reset_password
      );
      if (dataResetPassword && self.id === dataResetPassword.id) {
        setOpenAddPassword(true);
        setDataResetPassword(dataResetPassword);
      }
    }
  }, [self]);

  useEffect(() => {
    if (location.hash) {
      const hash = queryString.parse(location.hash, { parseNumbers: true });
      if (hash.open_edit === 1) {
        if (hash.return_url) {
          const returnUrl = hash.return_url + '#updated_jobseeker=1';
          setReturnUrl(returnUrl);
        }
        setOpenEdit(true);
      }
    }
  }, [location.hash]);

  const onRemoveEditInHash = () => {
    if (location.hash) {
      const hash = queryString.parse(location.hash, { parseNumbers: true });
      if (hash.open_edit && !hash.return_url) {
        delete hash.open_edit;
        const hashString = queryString.stringify(hash);
        router.replace({ pathname: pathname, hash: hashString });
      }
    }
  };

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    }
  };

  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getSimilar = async () => {
    let locationsArray = jobseeker.locations;
    const cityId = locationsArray[0];
    const districtIds = locationsArray.slice(1, locationsArray.length);

    const resp = await classifiedServices.getSimilarsJob({
      city_id: cityId,
      district_ids: districtIds,
      job_types: jobseeker.job_types,
      limit: limit,
      offset: 0
    });

    if (resp.success) {
      setSimilar(resp.data);
    }
  };

  const onCloseResetPassword = () => {
    storage.removeCache(Constant.storageKey.data_reset_password);
    setOpenAddPassword(false);
    setDataResetPassword(null);
  };

  const onCloseAndReload = () => {
    getJobSeeker();
    setOpenEdit(false);
    onRemoveEditInHash();

    if (returnUrl) {
      router.push(returnUrl);
    }
  };

  const onClickEdit = () => {
    setOpenEdit(true);
    dataLayer.push({
      event: 'edit_profile',
      user_id: self?.id ?? null
    });
  };

  const onPress = () => {
    if (history.length >= 1) {
      router.push('/');
    } else {
      router.back();
    }
  };

  const isJobTypeDelete = jobseeker?.is_job_type_delete;

  return (
    <>
      <AccountWrapper bgMobileWhite={false}>
        <AccountContainer paddingMobileZero={true}>
          <AccountContentWrapper>
            <AccountInfoSidebar
              data={self}
              displayPC={true}
              displayMobile={false}
              menuConfig={menuConfig}
              authorized={authorized}
              config={config}
              citiesConfig={citiesConfig}
              jobConfig={jobConfig}
              authType={authType}
              setOpenLogin={setOpenLogin}
              setStep={setStep}
              setReturnUrl={setUrl}
            />
            <AccountNavigator
              title="Hồ sơ của tôi"
              btnLeft={false}
              onPress={onPress}
            />
            <AccountContentMain>
              {openAddPassword && (
                <ResetPasswordModal
                  data={dataResetPassword}
                  onClose={onCloseResetPassword}
                  dispatch={dispatch}
                />
              )}

              <PageContainer>
                {jobseeker && (
                  <JobseekerProfile
                    jobseeker={jobseeker}
                    reloadJobseeker={getJobSeeker}
                    onView={() => setOpenView(true)}
                    onEdit={onClickEdit}
                    totalApplied={totalApplied}
                  />
                )}

                <BackgroundLinear color="linear-gradient(180deg, #3F7DE4 0%, #A3C3F8 84.37%)" />

                {isMobile && (
                  <span
                    className="icon-view"
                    onClick={() => setOpenView(true)}
                  ></span>
                )}

                {openView && (
                  <ViewProfileModal
                    jobseeker={jobseeker}
                    onClose={() => setOpenView(false)}
                    jobConfig={jobConfig}
                    citiesConfig={citiesConfig}
                    onEditProfile={onClickEdit}
                  />
                )}

                {openEdit && jobseeker && (
                  <EditInfoModal
                    onClose={() => {
                      setOpenEdit(false);
                      onRemoveEditInHash();
                    }}
                    onCloseAndReload={onCloseAndReload}
                    jobConfig={jobConfig}
                    jobseeker={jobseeker}
                    self={self}
                    dispatch={dispatch}
                    openEdit={openEdit}
                    citiesConfig={citiesConfig}
                  />
                )}
              </PageContainer>

              <PerformanceAndAutoApply
                jobseeker={jobseeker}
                totalApplied={totalApplied}
                onView={() => setOpenView(true)}
                onOpenMail={() => setIsOpenEmailPopup(true)}
                onViewOffPopup={() => setIsOpenTurnOffPopup(true)}
              />

              {isOpenEmailPopup &&
                !jobseeker?.apply_auto &&
                !isJobTypeDelete && (
                  <InfoAutoApplyPopup
                    onClose={() => setIsOpenEmailPopup(false)}
                    jobseeker={jobseeker}
                    sourceCode="vln-cv-detail"
                  />
                )}
              {isOpenTurnOffPopup && (
                <TurnOffPopup
                  onClose={() => setIsOpenTurnOffPopup(false)}
                  jobseeker={jobseeker}
                  sourceCode="vln-cv-detail"
                />
              )}

              {/* Tin đăng đã ứng tuyển + Việc làm phù hợp. */}
              <Applied setTotalApplied={setTotalApplied} />

              {similar?.items && <SimilarJob items={similar?.items} />}
            </AccountContentMain>
          </AccountContentWrapper>
        </AccountContainer>
      </AccountWrapper>

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}
    </>
  );
};

export default Jobseeker;
