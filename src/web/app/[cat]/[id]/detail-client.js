'use client';

import { useEffect, useRef, useState } from 'react';
import { Resources } from '@/resources';
import Meta from '@/components/common/seo/meta';
import { Breadcrumb, SplitLine } from '@/components/common';
import PostDetail from '@/components/post-detail';
import SlickStyle from '@/styles/slick';
import { useAppContext } from '@/context';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { gaPostItemEvent } from '@/utils/ga';
import { gaPageView } from '@/utils/ga-pageview';
import { trackingView } from '@/utils/listing';

export default function DetailClient(props) {
  const { detail } = props;
  const [openTooltip, setOpenTooltip] = useState(false);
  const refTooltip = useRef(null);

  const {
    state: {
      user: { self, jobseeker }
    }
  } = useAppContext();

  useOnClickOutside(refTooltip, () => setOpenTooltip(false));

  useEffect(() => {
    gaPageView('Post-Detail', null, self);
  }, []);

  useEffect(() => {
    if (!detail?.id) return;

    gaPostItemEvent(
      'view_job',
      props.categoryConfig,
      detail,
      null,
      self,
      jobseeker
    );

    trackingView(detail.id, detail.user_id);
  }, [detail]);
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
        jobConfig={props.jobConfig}
        refTooltip={refTooltip}
        openTooltip={openTooltip}
      />

      <SplitLine heightDesktop={32} heightMobile={18} />
    </>
  );
}
