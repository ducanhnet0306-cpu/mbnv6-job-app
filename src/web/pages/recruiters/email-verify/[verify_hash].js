import { PageLoader } from '@/components/common';
import { Constant, Resources } from '@/resources';
import { getCommonConfig, recruiterServices } from '@/services';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';

const PageLoadingWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9002;
  width: 100vw;
  height: 100vh;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
`;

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

  return (
    <PageLoadingWrapper>
      <div className="block-spinner"></div>
    </PageLoadingWrapper>
  );
};

VerifyEmail.config = {
  auth: true,
  layout: Constant.layout.style.common,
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
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default VerifyEmail;
