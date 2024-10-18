import { Constant, Resources } from '@/resources';
import { getCommonConfig, recruiterServices } from '@/services';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';

const VerifyEmail = () => {
  const router = useRouter();

  useEffect(() => {
    handleVerifyEmail();
  }, []);

  const handleVerifyEmail = async () => {
    const resp = await recruiterServices.emailVerify({
      verify_hash: router.query.verify_hash
    });

    if (resp.success) {
      localStorage.setItem(
        Constant.storageKey.token,
        JSON.stringify(resp.data.access_token)
      );
      location.href = Resources.pages.manageBusiness;
    } else {
      toast.error(resp.error.message);
    }
  };

  return <div></div>;
};

VerifyEmail.config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true
    },
    footer: true,
    onTop: true,
    sidebar: true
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

VerifyEmail.getInitialProps = async () => {
  const commonConfigTask = getCommonConfig();

  const [commonConfig] = await Promise.all([commonConfigTask]);

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default VerifyEmail;
