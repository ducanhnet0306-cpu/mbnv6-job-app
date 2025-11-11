import CandidateDetail from '@/components/candidate-detail';
import Meta from '@/components/common/seo/meta';
import { useAppContext } from '@/context';
import { Constant, Resources } from '@/resources';
import {
  commonServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices
} from '@/services';
import { seoCandidateDetail } from '@/utils/candidate';
import { getIdFromUrl } from '@/utils/common';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const Candidate = props => {
  const { citiesConfig, jobConfig, id, pathCurrent } = props;
  const route = useRouter();
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const [detailData, setDetailData] = useState({});
  const [seoData, setSeoData] = useState({});

  useEffect(() => {
    const getDetailInfo = async () => {
      const detail = await getDetail(id, true);
      if (detail) {
        const seo = seoCandidateDetail(
          detail,
          jobConfig?.job_types,
          citiesConfig
        );
        setSeoData(seo);
        if (pathCurrent !== seo.canonical) {
          route.replace(seo.canonical);
        }
      } else {
        route.replace(Resources.pages.candidates);
      }
    };

    getDetailInfo();
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Candidate detail',
      page_platform: 'Web',
      user_id: self?.id ?? null
    });
  }, []);

  const getDetail = async (id, returnData) => {
    const resp = await jobseekerServices.getDetail({ id });
    if (resp.success) {
      setDetailData(resp.data);
    } else {
      toast.error(resp.error?.message);
    }
    if (returnData) {
      return resp?.data || null;
    }
  };

  return (
    <>
      <Meta {...seoData} />

      <CandidateDetail
        citiesConfig={citiesConfig}
        detail={detailData}
        jobConfig={jobConfig}
        onReload={() => getDetail(detailData.user_id)}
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
      showSearch: false,
      showLogo: true
    },
    sidebar: true,
    footer: true,
    onTop: true,
    isListing: true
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

Candidate.getInitialProps = async ({ query }) => {
  const { slug } = query;

  const pathCurrent = `/chi-tiet-ung-vien/${slug}`;

  const id = getIdFromUrl(slug);

  const [jobConfig, commonConfig] = await Promise.all([
    getApiResp(commonServices.getJobConfig, {}),
    getCommonConfig()
  ]);

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer,
    jobConfig,
    citiesConfig: commonConfig.cities,
    id,
    pathCurrent
  };
};

export default Candidate;
