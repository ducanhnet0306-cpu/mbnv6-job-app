import CandidateDetail from '@/components/candidate-detail';
import Meta from '@/components/common/seo/meta';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import {
  commonServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices
} from '@/services';
import { capitalizeWords } from '@/utils/common';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const Candidate = props => {
  const { citiesConfig, jobConfig } = props;
  const router = useRouter();

  const {
    state: {
      user: { authorized }
    }
  } = useAppContext();

  const id = router.query?.slug[0];

  const [detail, setDetail] = useState({});
  const [title, setTitle] = useState('');

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Candidate detail',
      page_platform: 'Web'
    });
  }, []);

  useEffect(() => {
    getDetail(id);
  }, [id]);

  useEffect(() => {
    if (detail) {
      const getJobConfigValue = (name, value) =>
        jobConfig[name]?.find(i => i.id === value)?.name || '';

      const gender = getJobConfigValue('gender', detail.gender);
      setTitle(
        `${capitalizeWords(detail.full_name)} - ${gender} - ${
          detail.birth_year
        }`
      );
    }
  }, [detail]);

  const getDetail = async id => {
    const resp = await jobseekerServices.getDetail({ id });

    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error?.message);
    }
  };

  return (
    <>
      <Meta title={title} onlyTitle={true} />

      <CandidateDetail
        citiesConfig={citiesConfig}
        detail={detail}
        jobConfig={jobConfig}
        onReload={() => getDetail(id)}
        authorized={authorized}
      />
    </>
  );
};

Candidate.config = {
  auth: false,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: true,
      showLogo: true,
      isListing: true
    },
    sidebar: true,
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Candidate.getInitialProps = async () => {
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});
  const commonConfigTask = getCommonConfig();

  const [jobConfig, commonConfig] = await Promise.all([
    jobConfigTask,
    commonConfigTask
  ]);

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer,
    jobConfig,
    citiesConfig: commonConfig.cities
  };
};

export default Candidate;
