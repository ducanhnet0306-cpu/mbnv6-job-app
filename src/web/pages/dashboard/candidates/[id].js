import { storage } from '@/browser/storage';
import { AccountNavigator } from '@/components/account/style';
import Meta from '@/components/common/seo/meta';
import CandidateDetailContent from '@/components/dashboard/candidates/detail';
import { ModalPassword } from '@/components/dashboard/candidates/modal/modal-password';
import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import { commonServices, getCommonConfig } from '@/services';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const Candidates = ({ citiesConfig, menuConfig, config }) => {
  const router = useRouter();
  const {
    state: {
      user: { self }
    }
  } = useAppContext();

  const [openResetPassword, setOpenResetPassword] = useState(false);
  const [jobConfig, setJobConfig] = useState({});

  //** Effects */
  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
  }, []);

  useEffect(() => {
    const dataResetPassword = storage.getCache(
      Constant.storageKey.agent_reset_password
    );
    if (self && dataResetPassword?.user_id === self.id) {
      setOpenResetPassword(true);
    }
  }, [self]);

  //** Functions */
  const getJobConfig = async () => {
    const resp = await commonServices.getJobConfig();
    if (resp.success) {
      setJobConfig(resp.data);
    }
  };

  const onBack = () => {
    if (history.length === 1) {
      router.push(Resources.pages.manageCandidates);
    } else {
      router.back();
    }
  };

  const onCompleteResetPassword = () => {
    storage.removeCache(Constant.storageKey.agent_reset_password);
    setOpenResetPassword(false);
  };

  return (
    <>
      <Meta title="Quản lý ứng viên" />

      <div>
        <AccountNavigator
          title="Hồ sơ ứng viên"
          onPrev={onBack}
          btnLeft={true}
          btnRight={() => <div></div>}
        />
        <CandidateDetailContent
          jobConfig={jobConfig}
          self={self}
          citiesConfig={citiesConfig}
        />
      </div>

      {openResetPassword && <ModalPassword onClose={onCompleteResetPassword} />}
    </>
  );
};

Candidates.config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showTool: true
    },
    sidebar: true,
    footer: false,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

Candidates.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    citiesConfig: commonConfig.cities,
    menuConfig: commonConfig.config
  };
};

export default Candidates;
