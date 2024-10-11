import { Constant } from '@/resources';
import { getCommonConfig, recruiterServices } from '@/services';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

const VerifyEmail = () => {
  const router = useRouter();

  useEffect(() => {
    handleVerifyEmail();
  }, []);

  const handleVerifyEmail = async () => {
    const resp = await recruiterServices.emailVerify({
      verify_hash: router.query.verify_hash
    });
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
