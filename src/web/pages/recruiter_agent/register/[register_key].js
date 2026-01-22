import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import { storage } from '@/browser/storage';
import { PageLoader } from '@/components/common';
import { Constant, Resources } from '@/resources';
import { getCommonConfig, userServices } from '@/services';
import { ConfirmSwitchAccountModal } from '@/components/recruit-agent/modal';

const RecruiterAgentRegister = () => {
  const router = useRouter();
  const token = storage.getCache(Constant.storageKey.token);

  const [loading, setLoading] = useState(true);
  const [openSwitchAccount, setOpenSwitchAccount] = useState(false);
  const [registerData, setRegisterData] = useState(null);

  useEffect(() => {
    getRegisterKey();
  }, []);

  const onLoginSuccess = data => {
    storage.setCache(Constant.storageKey.token, data.access_token);
    if (!data.is_exists_user) {
      const dataResetPassword = {
        user_id: data.id
      };
      storage.setCache(
        Constant.storageKey.agent_reset_password,
        dataResetPassword
      );
    }
    window.location.replace(Resources.pages.manageCandidates);
  };

  const getRegisterKey = async () => {
    const resp = await userServices.checkRegisterKey(router.query.register_key);
    if (resp.success) {
      setRegisterData(resp.data);

      if (token) {
        setOpenSwitchAccount(true);
      } else {
        onLoginSuccess(resp.data);
      }
    } else {
      toast.error(resp.error.message);
      if (token) {
        router.replace('/');
      } else {
        setTimeout(() => {
          router.push(Resources.mbnPages.login());
        }, 1000);
      }
    }
    setLoading(false);
  };

  return (
    <>
      <div>
        {loading && <PageLoader />}

        {openSwitchAccount && (
          <ConfirmSwitchAccountModal
            setActive={setOpenSwitchAccount}
            data={registerData}
            onResolvedHandler={onLoginSuccess}
          />
        )}
      </div>
    </>
  );
};

RecruiterAgentRegister.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

RecruiterAgentRegister.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config
  };
};

export default RecruiterAgentRegister;
