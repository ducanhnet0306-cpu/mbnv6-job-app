import { Container } from '@/components/common';
import Meta from '@/components/common/seo/meta';
import CreateJobseekerStep from '@/components/create-jobseeker';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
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

const CreateJobseeker = ({ citiesConfig, seo }) => {
  const router = useRouter();

  const { dispatch } = useAppContext();

  const [jobConfig, setJobConfig] = useState({});
  const [checkingJobseeker, setCheckingJobseeker] = useState(true);

  useEffect(() => {
    if (Object.keys(jobConfig).length == 0) {
      getJobConfig();
    }
    getJobseeker();

    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.jobseeker }
    });
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Create profile',
      page_platform: 'Web'
    });
  }, []);

  const getJobConfig = async () => {
    const res = await commonServices.getJobConfig();
    if (res.success) {
      setJobConfig(res.data);
    }
  };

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
        <Container>Loading...</Container>
      ) : (
        <CreateJobseekerStep
          jobConfig={jobConfig}
          citiesConfig={citiesConfig}
          seo={seo}
        />
      )}
    </>
  );
};

CreateJobseeker.config = {
  auth: false,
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
  const menuConfig = commonConfig.config;
  const seoTask = getApiResp(seoServices.getJobSeekerSeo, null);

  const [seo] = await Promise.all([seoTask]);

  return {
    menuConfig,
    footer: commonConfig.footer,
    citiesConfig: commonConfig.cities,
    seo
  };
};

export default CreateJobseeker;
