import { Constant, Resources } from '@/resources';
import { getInitCommonConfig, userServices } from '@/services';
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

const codesPage = {
  jobseeker: 'jobseeker',
  suggestJDs: 'suggest_jds',
  cvDetail: 'cv_detail',
  candidates: 'candidates'
};

const EmailVerifyAll = () => {
  const router = useRouter();

  useEffect(() => {
    handleVerifyEmail();
  }, []);

  const handleVerifyEmail = async () => {
    const resp = await userServices.emailVerify({
      verify_hash: router.query.verify_hash
    });

    if (resp.success) {
      localStorage.setItem(
        Constant.storageKey.token,
        JSON.stringify(resp.data.access_token)
      );

      const code = resp.data.code.split('-');

      switch (code[0]) {
        case codesPage.jobseeker:
          location.href = Resources.pages.jobseeker;
          break;
        case codesPage.suggestJDs:
          location.href = Resources.pages.suggestJDs;
          break;
        case codesPage.cvDetail:
          if (code.length < 2) {
            location.href = '/';
          } else {
            location.href = Resources.pages.cvDetail(code[1]);
          }
          break;
        case codesPage.candidates:
          location.href = Resources.pages.manageCandidates;
          break;

        default:
          location.href = '/';
          break;
      }
    } else {
      router.push('/').then(() => {
        toast.error(resp.error.message);
      });
    }
  };
  return (
    <PageLoadingWrapper>
      <div className="block-spinner"></div>
    </PageLoadingWrapper>
  );
};

EmailVerifyAll.config = {
  auth: false,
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

EmailVerifyAll.getInitialProps = async () => {
  const commonConfig = await getInitCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default EmailVerifyAll;
