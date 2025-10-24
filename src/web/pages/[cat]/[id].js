import { useEffect, useRef, useState } from 'react';
import { Constant, Resources } from 'resources';
import Meta from 'components/common/seo/meta';
import {
  copyJSON,
  getClassifiedProperties,
  isShowTooltipApply
} from 'utils/common';
import SlickStyle from 'styles/slick';
import { loadFavoriteClassifieds } from 'utils/favorites';
import { useRouter } from 'next/router';
import {
  classifiedServices,
  commonServices,
  getCommonConfig
} from '@/services';

import { Breadcrumb, SplitLine } from '@/components/common';
import PostDetail from '@/components/post-detail';
import { trackingView } from '@/utils/listing';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { getViewJobGA } from '@/utils/ga';
import { handleRedirect } from '@/utils/redirect';

const Detail = props => {
  loadFavoriteClassifieds();
  const router = useRouter();

  const [detail, setDetail] = useState(props.detail ?? {});
  const refTooltip = useRef(null);
  const [openTooltip, setOpenTooltip] = useState(false);
  const [suggests, setSuggests] = useState(jobsList);

  useOnClickOutside(refTooltip, () => {
    setOpenTooltip(false);
  });

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'page_view',
      page_type: 'Job Detail',
      page_platform: 'Web'
    });
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    if (props.detail?.id && detail.id !== props.detail?.id) {
      setDetail(props.detail);
    }
  }, [router]);

  useEffect(() => {
    if (Object.keys(detail).length > 0) {
      viewJobGA(detail);

      trackingView(detail.id, detail.user_id);
    }
  }, [detail]);

  useEffect(() => {
    if (Object.keys(detail).length > 0) {
      setOpenTooltip(
        isShowTooltipApply(detail.service_end, detail.subcategory_id)
      );
    }
  }, [detail]);

  const viewJobGA = detail => {
    const data = getViewJobGA(detail, props.categoryConfig);
    dataLayer.push(data);
  };

  if (props.notFound) {
    return null;
  }

  const canonical = Resources.url.rootUrl + detail.url;
  const imgDefaultSrc = Resources.images.og_image;
  const preloads = [];
  let firstImg = imgDefaultSrc;
  if (detail.images && detail.images.length > 0) {
    detail.images.slice(0, 1).map(i => {
      firstImg = i.thumb_url.replace(
        /\/images\/thumb-(g?)list\//g,
        '/images/thumb-detail/'
      );
      preloads.push({ desktop: firstImg, mobile: firstImg });
    });
  }

  const jobPostingSchema = {
    '@context': 'http://schema.org',
    '@type': 'JobPosting',
    title: detail.title,
    description: detail.body,
    datePosted: detail.publish_at,
    validThrough: detail.job_submission_expired,
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'Viet Nam'
    },
    employmentType: detail.job_contract_type_name,
    hiringOrganization: {
      '@type': 'Organization',
      name: detail.job_company_name
      // "sameAs" : "https://muaban.net/",
      // "logo" : "https://muaban.net/images/logo.png"
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'VND',
      value: {
        '@type': 'QuantitativeValue',
        minValue: detail.job_min_salary,
        maxValue: detail.job_max_salary,
        value: detail.price,
        unitText: detail.job_salary_type_name
      }
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: detail.address,
        addressLocality: detail.location,
        addressRegion: detail.address_region,
        postalCode: detail.postal_code,
        addressCountry: 'VN'
      }
    },
    educationRequirements: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: detail.job_education_name
    },
    experienceInPlaceOfEducation: true
  };

  if (detail.job_has_experience) {
    jobPostingSchema.experienceRequirements = {
      '@type': 'OccupationalExperienceRequirements',
      monthsOfExperience: detail.job_experience_name
    };
  }

  return (
    <>
      <Meta
        robots={'index,follow'}
        title={detail.title}
        description={detail.summary}
        canonical={canonical}
        og_image={firstImg}
        preloads={preloads}
        fontCss={true}
      />

      {detail.job_posting && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jobPostingSchema)
          }}
        />
      )}

      <SlickStyle />

      {detail.breadcrumbs && <Breadcrumb data={detail.breadcrumbs} />}

      <PostDetail
        detail={detail}
        similars={props.similar.items}
        categoryConfig={props.categoryConfig}
        citiesConfig={props.citiesConfig}
        refTooltip={refTooltip}
        openTooltip={openTooltip}
        jobConfig={props.jobConfig}
        suggests={suggests}
      />

      <SplitLine heightDesktop={32} heightMobile={18} />
    </>
  );
};

const getClassifiedId = url => {
  var m = url.match(/\d+$/g);
  return m ? parseInt(m[0], 10) : 0;
};

Detail.config = {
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
      main: true,
      mobile: false,
      showSearch: false,
      showBack: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Detail.getInitialProps = async ({ res, query }) => {
  // Get common configs.
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  // Classified detail.
  const classified_id = getClassifiedId(query.id);
  let redirectUrl = `${Resources.pages.listing}`;

  const resp = await classifiedServices.getDetail({ id: classified_id });
  if (resp.success) {
    const detail = resp.data;

    // Nếu url từ browser khác detail.url -> redirect đến detail.url.
    const queryUrl = `/${query.cat}/${query.id}`;
    if (queryUrl !== detail.url) {
      handleRedirect(res, 301, detail.url);
    }

    let similar = {};
    const similarParams = getClassifiedProperties(detail, []);
    const similarResp = await classifiedServices.getSimilars({
      ...similarParams
    });
    if (similarResp.success) {
      similar = copyJSON(similarResp.data);
      const index = similar.items.findIndex(i => i.id == classified_id);
      if (index > -1) {
        similar.items.splice(index, 1);
      }
      const limit = 9;
      if (similar.items.length > limit) {
        similar.items.splice(limit);
      }
    }

    let jobConfig = {};

    const jobConfigResp = await commonServices.getJobConfig();
    if (jobConfigResp.success) {
      jobConfig = jobConfigResp.data;
    }

    if (res) {
      res?.setHeader(
        'Cache-Control',
        process.env.NEXT_PUBLIC_CACHE_DETAIL || 'public, max-age=30'
      );
    }

    return {
      similar,
      detail,
      menuConfig,
      footer: commonConfig.footer,
      categoryConfig: commonConfig.categories,
      citiesConfig: commonConfig.cities,
      jobConfig
    };
  } else if (resp.error && resp.error.url) {
    redirectUrl = resp.error.url;
  }

  // Error redirect
  handleRedirect(res, 302, redirectUrl);
};

export default Detail;
const jobsList = [
  {
    id: 1,
    name: 'Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-1'
  },
  {
    id: 2,
    name: 'Việc làm công nhân TPHCM Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-2'
  },
  {
    id: 3,
    name: 'Việc làm công nhân TPHCM Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-3'
  },
  {
    id: 4,
    name: 'Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-4'
  },
  {
    id: 5,
    name: 'Việc làm công nhân TPHCM Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-5'
  },
  {
    id: 6,
    name: 'Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-2'
  },
  {
    id: 7,
    name: 'Việc làm công nhân TPHCM Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-3'
  },
  {
    id: 8,
    name: 'Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-4'
  },
  {
    id: 9,
    name: 'Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-5'
  },
  {
    id: 10,
    name: 'Việc làm công nhân TPHCM',
    url: '/jobs/worker-hcmc-2'
  }
];
