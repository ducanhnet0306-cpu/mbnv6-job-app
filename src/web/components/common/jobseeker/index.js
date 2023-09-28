import { storage } from '@/browser/storage';
import { useAppContext } from '@/context';
import { useEffect, useState } from 'react';
import { PageContainer } from './style';
import JobseekerProfile from './profile';
import { commonServices, jobseekerServices } from '@/services';
import { Container } from '../container';
import { ViewProfileModal } from './view-profile';
import { EditInfoModal } from './edit-info';

const Jobseeker = ({ citiesConfig }) => {
  const {
    state: {
      user: { self }
    },
    dispatch
  } = useAppContext();

  const [openAddPassword, setOpenAddPassword] = useState(false);
  const [dataResetPassword, setDataResetPassword] = useState(null);
  const [jobseeker, setJobseeker] = useState({});
  const [openView, setOpenView] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [jobConfig, setJobConfig] = useState({});

  useEffect(() => {
    getJobSeeker();
  }, []);

  useEffect(() => {
    getJobConfig();
  }, []);

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success) {
      setJobseeker(resp.data);
    }
  };

  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const onCloseResetPassword = () => {
    storage.removeCache(Constant.storageKey.open_password);
    storage.removeCache(Constant.storageKey.data_reset_password);
    setOpenAddPassword(false);
    setDataResetPassword(null);
  };

  return (
    <Container>
      {openAddPassword && (
        <ResetPasswordModal
          data={dataResetPassword}
          onClose={onCloseResetPassword}
          dispatch={dispatch}
        />
      )}

      <PageContainer>
        <JobseekerProfile
          jobseeker={jobseeker}
          reloadJobseeker={getJobSeeker}
          onView={() => setOpenView(true)}
        />

        {openView && (
          <ViewProfileModal
            jobseeker={jobseeker}
            onClose={() => setOpenView(false)}
            jobConfig={jobConfig}
            citiesConfig={citiesConfig}
            onEditProfile={() => setOpenEdit(true)}
          />
        )}

        {openEdit && (
          <EditInfoModal
            onClose={() => setOpenEdit(false)}
            jobConfig={jobConfig}
            jobseeker={jobseeker}
            self={self}
            dispatch={dispatch}
          />
        )}

        {/* Tin đăng đã ứng tuyển + Việc làm phù hợp. */}
      </PageContainer>
    </Container>
  );
};

export default Jobseeker;
