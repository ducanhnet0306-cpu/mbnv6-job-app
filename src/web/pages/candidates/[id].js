import CandidateDetail from '@/components/candidate-detail';
import Meta from '@/components/common/seo/meta';
import { useAppContext } from '@/context';
import { userAction } from '@/context/actions/user-action';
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
    },
    dispatch
  } = useAppContext();

  const id = router.query.id;

  const [detail, setDetail] = useState({});

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Candidate detail',
      page_platform: 'Web'
    });

    dispatch({
      type: userAction.AUTH_TYPE,
      payload: { authType: Constant.authType.employer }
    });
  }, []);

  useEffect(() => {
    getDetail(id);
  }, [id]);

  const getDetail = async id => {
    const resp = await jobseekerServices.getDetail({ id });
    if (resp.success) {
      setDetail(resp.data);
    } else {
      toast.error(resp.error.message);
    }
  };

  return (
    <>
      <Meta title="Chi tiết ứng viên" />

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
    footer: commonConfig.footer,
    jobConfig,
    citiesConfig: commonConfig.cities
  };
};

export default Candidate;
