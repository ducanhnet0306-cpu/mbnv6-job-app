import { storage } from '@/browser/storage';
import { Container, PageLoader } from '@/components/common';
import Meta from '@/components/common/seo/meta';
import CreateJobseekerStep from '@/components/create-jobseeker';
import CreateJobseekerStepAI from '@/components/create-jobseeker/create-ai';
import { useAppContext } from '@/context';

import { Constant, Resources } from '@/resources';
import {
  commonServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices,
  seoServices
} from '@/services';

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const CreateJobseeker = ({ citiesConfig = {}, jobConfig = {}, seo }) => {
  const router = useRouter();
  const {
    state: {
      user: { self }
    }
  } = useAppContext();
  const [checkingJobseeker, setCheckingJobseeker] = useState(true);

  useEffect(() => {
    getJobseeker();
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Create profile',
      page_platform: 'Web',
      user_id: self?.id ?? null
    });
  }, []);

  const getJobseeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      router.replace(Resources.pages.jobseeker);
    } else {
      setCheckingJobseeker(false);
    }
  };

  return (
    <>
      <Meta title="Tạo hồ sơ" />

      {checkingJobseeker ? (
        <Container>
          <PageLoader />
        </Container>
      ) : (
        <>
          <CreateJobseekerStep
            jobConfig={jobConfig}
            citiesConfig={citiesConfig}
            seo={seo}
          />
        </>
      )}
    </>
  );
};

CreateJobseeker.config = {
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
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true,
  test: true
};

CreateJobseeker.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});
  const menuConfig = commonConfig.config;
  const seoTask = getApiResp(seoServices.getJobSeekerSeo, null);

  const [seo, jobConfig] = await Promise.all([seoTask, jobConfigTask]);

  return {
    menuConfig,
    footer: commonConfig.footer,
    citiesConfig: commonConfig.cities,
    seo,
    jobConfig
  };
};

export default CreateJobseeker;
