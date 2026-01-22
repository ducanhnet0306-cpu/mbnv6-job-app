'use client';

import { useEffect, useRef, useState } from 'react';
import { Breadcrumb, SplitLine } from '@/components/common';
import PostDetail from '@/components/post-detail';
import SlickStyle from '@/styles/slick';
import { useAppContext } from '@/context';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { gaPostItemEvent } from '@/utils/ga';
import { gaPageView } from '@/utils/ga-pageview';
import { trackingView } from '@/utils/listing';
import React from 'react';

// ============= Type Definitions =============

interface BreadcrumbItem {
  name: string;
  url: string;
  [key: string]: any;
}

interface SimilarItem {
  id: number;
  title?: string;
  url?: string;
  [key: string]: any;
}

interface SimilarData {
  items: SimilarItem[];
  [key: string]: any;
}

interface ClassifiedDetail {
  id: number;
  title: string;
  body?: string;
  summary?: string;
  url: string;
  user_id?: number;
  publish_at?: string;
  job_submission_expired?: string;
  job_contract_type_name?: string;
  job_company_name?: string;
  job_min_salary?: number;
  job_max_salary?: number;
  price?: number;
  job_salary_type_name?: string;
  address?: string;
  location?: string;
  address_region?: string;
  postal_code?: string;
  job_education_name?: string;
  job_has_experience?: boolean;
  job_experience_name?: string;
  job_posting?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  [key: string]: any;
}

interface MenuConfig {
  [key: string]: any;
}

interface Footer {
  [key: string]: any;
}

interface CategoryConfig {
  [key: string]: any;
}

interface CitiesConfig {
  [key: string]: any;
}

interface JobConfig {
  [key: string]: any;
}

interface JobPostingSchema {
  '@context': string;
  '@type': string;
  title: string;
  description?: string;
  datePosted?: string;
  validThrough?: string;
  applicantLocationRequirements: {
    '@type': string;
    name: string;
  };
  employmentType?: string;
  hiringOrganization: {
    '@type': string;
    name?: string;
  };
  baseSalary: {
    '@type': string;
    currency: string;
    value: {
      '@type': string;
      minValue?: number;
      maxValue?: number;
      value?: number;
      unitText?: string;
    };
  };
  jobLocation: {
    '@type': string;
    address: {
      '@type': string;
      streetAddress?: string;
      addressLocality?: string;
      addressRegion?: string;
      postalCode?: string;
      addressCountry: string;
    };
  };
  educationRequirements: {
    '@type': string;
    credentialCategory?: string;
  };
  experienceInPlaceOfEducation: boolean;
  experienceRequirements?: {
    '@type': string;
    monthsOfExperience?: string;
  };
}

interface DetailClientProps {
  detail: ClassifiedDetail;
  similar: SimilarData;
  menuConfig: MenuConfig;
  footer: Footer;
  categoryConfig: CategoryConfig;
  citiesConfig: CitiesConfig;
  jobConfig: JobConfig;
  notFound?: boolean;
  url: string;
}

// ============= Component =============

export default function DetailClient(props: DetailClientProps) {
  const { detail } = props;
  const [openTooltip, setOpenTooltip] = useState<boolean>(false);
  const refTooltip = useRef<HTMLDivElement>(null);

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

  const jobPostingSchema: JobPostingSchema = {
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
