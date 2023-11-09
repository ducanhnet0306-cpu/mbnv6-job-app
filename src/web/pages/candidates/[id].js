import CandidateDetail from '@/components/candidate-detail';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import {
  commonServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices
} from '@/services';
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

  const id = router.query.id;

  const [detail, setDetail] = useState(props.detail || {});

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      page_type: 'Listing',
      page_platform: 'Web'
    });
  }, []);

  useEffect(() => {
    if (!router.isReady) return;

    if (props.detail && detail.id !== props.detail?.user_id) {
      setDetail(props.detail);
    }
  }, [router]);

  useEffect(() => {
    if (authorized) {
      getDetail(id);
    }
  }, [authorized]);

  const getDetail = async id => {
    const resp = await jobseekerServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error.message);
    }
  };

  return (
    <CandidateDetail
      citiesConfig={citiesConfig}
      detail={detail}
      jobConfig={jobConfig}
      onReload={() => getDetail(id)}
      authorized={authorized}
    />
  );
};

Candidate.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: true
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
  isBgr: true
};

Candidate.getInitialProps = async ({ query }) => {
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});
  const commonConfigTask = getCommonConfig();
  const getDetailTask = getApiResp(jobseekerServices.getDetail, {
    id: query.id
  });

  const [jobConfig, commonConfig, detail] = await Promise.all([
    jobConfigTask,
    commonConfigTask,
    getDetailTask
  ]);

  return {
    detail,
    menuConfig: commonConfig.config,
    jobConfig,
    citiesConfig: commonConfig.cities
  };
};

export default Candidate;
