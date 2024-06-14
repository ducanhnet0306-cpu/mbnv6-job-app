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
import { classifiedServices, getCommonConfig } from '@/services';
import { redirect } from 'next/dist/server/api-utils';
import { Breadcrumb, SplitLine } from '@/components/common';
import PostDetail from '@/components/post-detail';
import { trackingView } from '@/utils/listing';
import { useOnClickOutside } from '@/hooks/use-click-outside';
const isSandbox = process.env.NEXT_PUBLIC_IS_SANDBOX === 'true';

const Detail = props => {
  loadFavoriteClassifieds();
  const router = useRouter();

  const [detail, setDetail] = useState(props.detail ?? {});
  const refTooltip = useRef(null);
  const [openTooltip, setOpenTooltip] = useState(false);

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
    if (detail.id !== props.detail.id) {
      setDetail(props.detail);
    }
  }, [router]);

  useEffect(() => {
    viewJobGA(detail);

    trackingView(detail.id);
  }, [detail]);

  useEffect(() => {
    if (detail && isSandbox) {
      setOpenTooltip(
        isShowTooltipApply(detail.service_end, detail.subcategory_id)
      );
    }
  }, [detail]);

  const viewJobGA = item => {
    const categoryConfig = props.categoryConfig;
    const data = {
      event: 'view_job',
      post_id: item.id,
      post_category: categoryConfig[item.category_id]?.name,
      post_category2: categoryConfig[item.subcategory_id]?.name,
      company_id: item.business?.user_id || null,
      company_name: item.business?.name || null,
      salary: item.price_display,
      location: item.location
    };
    dataLayer.push(data);
  };

  const canonical = Resources.url.rootUrl + detail.url;
  const imgDefaultSrc = `${Resources.images.staticUrl}/images/category-${detail.category_id}.png`;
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

  useOnClickOutside(refTooltip, () => {
    setOpenTooltip(false);
  });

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
            __html: JSON.stringify({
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
                name: detail.business?.name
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
              experienceRequirements: {
                '@type': 'OccupationalExperienceRequirements',
                monthsOfExperience: detail.job_experience_name
              },
              experienceInPlaceOfEducation: true
            })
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
      const limit = 8;
      if (similar.items.length > limit) {
        similar.items.splice(limit);
      }
    }

    if (res) {
      res?.setHeader(
        'Cache-Control',
        process.env.NEXT_PUBLIC_CACHE_DETAIL || 'no-cache'
      );
    }

    return {
      similar,
      detail,
      menuConfig,
      footer: commonConfig.footer,
      categoryConfig: commonConfig.categories,
      citiesConfig: commonConfig.cities
    };
  } else if (resp.error && resp.error.url) {
    redirectUrl = resp.error.url;
  }

  // Error redirect
  if (res) {
    redirect(res, 302, redirectUrl);
    res.end();
  } else {
    window.location.replace(redirectUrl);
  }
};

export default Detail;
