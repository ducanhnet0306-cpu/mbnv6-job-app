import CandidateDetail from '@/components/candidate-detail';
import { Constant } from '@/resources';
import {
  candidateServices,
  commonServices,
  getApiResp,
  getCommonConfig
} from '@/services';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const Candidate = props => {
  const { citiesConfig, jobConfig } = props;
  const router = useRouter();

  const id = router.query.id;

  const [detail, setDetail] = useState({});

  useEffect(() => {
    getDetail(id);
  }, [id]);

  const getDetail = async id => {
    const resp = await candidateServices.getDetail({ id });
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
      setDetail={setDetail}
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

Candidate.getInitialProps = async () => {
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});
  const commonConfigTask = getCommonConfig();

  const [jobConfig, commonConfig] = await Promise.all([
    jobConfigTask,
    commonConfigTask
  ]);

  return {
    menuConfig: commonConfig.config,
    jobConfig,
    citiesConfig: commonConfig.cities
  };
};

export default Candidate;
