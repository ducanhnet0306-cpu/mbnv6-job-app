import { storage } from '@/browser/storage';
import { ResetPasswordModal } from '@/components/common/jobseeker/reset-password';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { commonServices } from '@/services';
import { useEffect, useState } from 'react';

const Jobseeker = () => {
  const { dispatch } = useAppContext();

  const [jobConfig, setJobConfig] = useState({});
  const [openAddPassword, setOpenAddPassword] = useState(false);
  const [dataResetPassword, setDataResetPassword] = useState(null);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, []);

  useEffect(() => {
    const value = storage.getCache(Constant.storageKey.open_password);
    const data = storage.getCache(Constant.storageKey.data_reset_password);
    setOpenAddPassword(value);
    setDataResetPassword(data);
  }, []);

  const getJobConfig = async () => {
    const res = await commonServices.getJobConfig();
    if (res.success) {
      setJobConfig(res.data);
    }
  };

  const onCloseResetPassword = () => {
    storage.removeCache(Constant.storageKey.open_password);
    storage.removeCache(Constant.storageKey.data_reset_password);
    setOpenAddPassword(false);
    setDataResetPassword(null);
  };

  return (
    <>
      {openAddPassword && (
        <ResetPasswordModal
          data={dataResetPassword}
          onClose={onCloseResetPassword}
          dispatch={dispatch}
        />
      )}
    </>
  );
};

Jobseeker.config = {
  auth: true,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true,
  test: true
};

export default Jobseeker;
