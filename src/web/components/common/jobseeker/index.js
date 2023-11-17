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
import { Container } from '../container';
import { ViewProfileModal } from './view-profile';
import SimilarJob from './similar-job';
import Applied from './applied';
import { EditInfoModal } from './edit-info';
import { ResetPasswordModal } from './reset-password';
import { Constant, Resources } from '@/resources';
import { useRouter } from 'next/router';
import {
  AccountContainer,
  AccountContentMain,
  AccountContentWrapper,
  AccountNavigator,
  AccountWrapper
} from '@/components/account/style';
import AccountInfoSidebar from '@/components/account/account-info/sidebar';

const Jobseeker = props => {
  const { categoryConfig, citiesConfig, menuConfig, config } = props;
  const {
    state: {
      user: { authorized, self },
      common: { isMobile }
    },
    dispatch
  } = useAppContext();

  const router = useRouter();

  const [openAddPassword, setOpenAddPassword] = useState(false);
  const [dataResetPassword, setDataResetPassword] = useState(null);
  const [jobseeker, setJobseeker] = useState();
  const [similar, setSimilar] = useState();
  const [openView, setOpenView] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [jobConfig, setJobConfig] = useState({});
  const [totalApplied, setTotalApplied] = useState(0);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      page_type: 'Profile',
      page_platform: 'Web'
    });
  }, []);

  useEffect(() => {
    if (authorized) {
      getJobSeeker();
      getJobConfig();
    }
  }, [authorized]);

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
    if (jobseeker) {
      getSimilar();
    }
  }, [jobseeker]);

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      setJobseeker(resp.data);
    } else {
      router.replace(Resources.pages.createJobseeker);
    }
  };

  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const getSimilar = async () => {
    const resp = await classifiedServices.getSimilars({
      city_id: jobseeker.city_id,
      district_id: jobseeker.district_id,
      job_type: jobseeker.job_type,
      price: jobseeker.price,
      category_id: Constant.catId
    });

    if (resp.success) {
      let similar = resp.data;
      const limit = 6;
      if (similar.items.length > limit) {
        similar.items.splice(limit);
      }

      setSimilar(similar);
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
  };

  const onClickEdit = () => {
    setOpenEdit(true);
    dataLayer.push({
      event: 'edit_profile'
    });
  };

  return (
    <>
      <AccountWrapper bgMobileWhite={true}>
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
            />

            <AccountNavigator
              title="Hồ sơ của tôi"
              btnLeft={false}
              onPress={() => router.back()}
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
                {openEdit && (
                  <EditInfoModal
                    onClose={() => setOpenEdit(false)}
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

              {/* Tin đăng đã ứng tuyển + Việc làm phù hợp. */}
              <Applied
                categoryConfig={categoryConfig}
                setTotalApplied={setTotalApplied}
              />

              <SimilarJob
                items={similar?.items}
                categoryConfig={categoryConfig}
              />
            </AccountContentMain>
          </AccountContentWrapper>
        </AccountContainer>
      </AccountWrapper>
    </>
  );
};

export default Jobseeker;
