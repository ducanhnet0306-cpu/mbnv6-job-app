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
import {
  getJobValueSEOCandidateDetail,
  getLocationSeoCandidateDetail
} from '@/utils/candidate';
import { getIdFromUrl, toPascalCaseWithSpaces } from '@/utils/common';
import { redirect } from 'next/dist/server/api-utils';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const Candidate = props => {
  const { citiesConfig, jobConfig, detail, seo } = props;
  const router = useRouter();
  const [detailData, setDetailData] = useState(detail || {});
  const {
    state: {
      user: { authorized }
    }
  } = useAppContext();

  const id = router.query?.slug[0];

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Candidate detail',
      page_platform: 'Web'
    });
  }, []);

  const getDetail = async id => {
    const resp = await jobseekerServices.getDetail({ id });

    if (resp.success) {
      setDetailData(resp.data);
    } else {
      toast.error(resp.error?.message);
    }
  };

  return (
    <>
      <Meta {...seo} />

      <CandidateDetail
        citiesConfig={citiesConfig}
        detail={detailData}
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

Candidate.getInitialProps = async ({ res, query }) => {
  const { slug } = query;

  const id = getIdFromUrl(slug) || slug;

  const jobConfig = await getApiResp(commonServices.getJobConfig, {});
  const commonConfig = await getCommonConfig();

  const detail = await getApiResp(jobseekerServices.getDetail, { id });

  if (!detail) {
    if (res) {
      redirect(res, 302, Resources.pages.candidates);
      res.end();
    } else {
      window.location.replace(Resources.pages.candidates);
    }
  }

  const { full_name, job_types, locations } = detail;
  let seo = {};

  if (Object.keys(jobConfig).length > 0) {
    const jobValues = getJobValueSEOCandidateDetail(
      jobConfig,
      'job_types',
      job_types
    );
    const locationName = getLocationSeoCandidateDetail(
      commonConfig?.cities,
      locations
    );

    const fullName = toPascalCaseWithSpaces(full_name);
    seo.title = `${fullName} ứng tuyển ${jobValues} tại ${locationName}`;
    seo.description = `Xem hồ sơ ứng viên ${fullName} ứng tuyển  ${jobValues} tại ${locationName}. Nhà tuyển dụng dễ dàng tìm kiếm và liên hệ ngay tại Vieclam.net.`;
    seo.canonical = `/chi-tiet-ung-vien/${slug}`;
  }

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer,
    jobConfig,
    citiesConfig: commonConfig.cities,
    detail: detail || null,
    seo
  };
};

export default Candidate;
