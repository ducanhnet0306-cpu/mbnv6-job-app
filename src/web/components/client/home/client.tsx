'use client';

import { SplitLine } from '@/components/common';
import HomeSearch from '@/components/home/search';
import Category from '@/components/home/category';
import { Constant, Resources } from '@/resources';
import { classifiedServices } from '@/services';
import SlickStyle from '@/styles/slick';
import Banner from '@/components/home/banner';
import SpecialJob from '@/components/home/special-job';
import LatestJob from '@/components/home/latest-job';
import {
  loadFavoriteCandidates,
  loadFavoriteClassifieds
} from '@/utils/favorites';
import { useEffect, useState } from 'react';
import Meta from '@/components/common/seo/meta';
import SEO from '@/components/common/seo';
import CreateJobseekerHome from '@/components/home/create-jobseeker';
import { isBrowser } from '@/utils/common';
import { toast } from 'react-toastify';
import { trackingImpression } from '@/utils/listing';
import QuickJob from '@/components/home/quick-job';
import Recruiter from '@/components/home/recruiter';
import { useCommon, UseCommonType } from '@/hooks/use-common';
import { useAppContext } from '@/context';
import { gaPageView } from '@/utils/ga-pageview';
import dynamic from 'next/dynamic';
import SuggestBottomBar from '@/components/common/suggest-bottom-bar';
import { useRouter } from 'next/navigation';
import { MouseEvent } from 'react';

const LoginPopup = dynamic(() => import('@/components/common/login-popup'), {
  ssr: false
});

// Type Definitions
interface QuickJobProps {
  id: string | number;
  name: string;
  url?: string;
  icon_pos: { x: string; y: string };
  [key: string]: any;
}

interface BannerProps {
  id: string | number;
  image: string;
  url?: string;
  alt?: string;
  [key: string]: any;
}

interface JobItem {
  id: string | number;
  title: string;
  org?: { id: number; is_partner: boolean; org_level: number };
  category_id?: string | number;
  category_ids?: number[];
  url?: string;
  city_id?: number;
  district_id?: number;
  covers?: string[];
  is_company?: boolean;
  is_expired?: boolean;
  job_sort?: number;
  job_types?: number[];
  location?: string;
  price?: number;
  price_display?: string;
  publish_at?: string;
  publish_display?: string;
  service_end?: string;
  service_id?: number;
  service_ids?: number[];
  site_id?: number;
  sort?: number;
  subcategory_id?: number;
  total_images?: number;
  user_id?: number;
  company_image?: string;
  company_name?: string;
  [key: string]: any;
}

interface JobList {
  items: JobItem[];
  total: number;
  [key: string]: any;
}

interface Organization {
  id: string | number;
  name: string;
  logo?: string;
  slug?: string;
  [key: string]: any;
}

interface OrganizationList {
  items: Organization[];
  total: number;
  [key: string]: any;
}

interface PopularSearch {
  url: string;
  name: string;
}

interface SEOData {
  id: number;
  title?: string;
  keywords?: string;
  canonical?: string;
  head_title?: string;
  [key: string]: any;
}

interface HomeClientProps {
  quickJobs?: QuickJobProps[];
  banners?: BannerProps[];
  specialJobs?: JobList;
  latestJobs?: JobList;
  seo?: SEOData;
  organizations?: OrganizationList;
  popularSearches?: PopularSearch[];
  latestEnterprises?: JobList;
}

interface OrganizationSchema {
  '@context': string;
  '@graph': Array<{
    '@type': string;
    '@id': string;
    name: string;
    legalName: string;
    url: string;
    logo: string;
    image: string;
    telephone: string;
    priceRange: string;
    contactPoint: {
      '@type': string;
      telephone: string;
      contactType: string;
      email: string;
      availableLanguage: string[];
    };
    address: {
      '@type': string;
      streetAddress: string;
      addressLocality: string;
      addressRegion: string;
      postalCode: string;
      addressCountry: string;
    };
    openingHoursSpecification: Array<{
      '@type': string;
      dayOfWeek: string[];
      opens: string;
      closes: string;
    }>;
    sameAs: string[];
    foundingDate: string;
  }>;
}

const trackingIds: string[] = [];

export default function HomeClient(props: HomeClientProps) {
  const {
    quickJobs,
    banners,
    specialJobs,
    latestJobs,
    seo,
    organizations,
    popularSearches,
    latestEnterprises
  } = props;

  loadFavoriteClassifieds();
  loadFavoriteCandidates();

  const router = useRouter();

  const {
    state: {
      common: {
        commonData: { cities, categories }
      },
      user: { self, authorized }
    }
  } = useAppContext();

  const [openLogin, setOpenLogin] = useState<boolean>(false);
  const [step, setStep] = useState<string>('');
  const [returnUrl, setReturnUrl] = useState<string>('');
  const [isShowSuggestPosting, setIsShowSuggestPosting] =
    useState<boolean>(false);

  const organizationSchema: OrganizationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EmploymentAgency',
        '@id': 'https://vieclam.net/#employmentAgency',
        name: 'vieclam.net',
        legalName: 'Công Ty Cổ Phần Định Anh',
        url: 'https://vieclam.net/',
        logo: 'https://vieclam.net/logo/vieclam.svg',
        image: 'https://vieclam.net/logo/vieclam.svg',
        telephone: '+84-28-7300-1234',
        priceRange: '$$$',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+84-28-7300-1234',
          contactType: 'Customer Service',
          email: 'trogiup@vieclam.net',
          availableLanguage: ['Vietnamese']
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'A35 Nam Quang 2, Phú Mỹ Hưng, P.Tân Phong, Quận 7, TP.Hồ Chí Minh',
          addressLocality: 'Thành phố Hồ Chí Minh',
          addressRegion: 'HCM',
          postalCode: '700000',
          addressCountry: 'VN'
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'https://schema.org/Monday',
              'https://schema.org/Tuesday',
              'https://schema.org/Wednesday',
              'https://schema.org/Thursday',
              'https://schema.org/Friday'
            ],
            opens: '08:30',
            closes: '12:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'https://schema.org/Monday',
              'https://schema.org/Tuesday',
              'https://schema.org/Wednesday',
              'https://schema.org/Thursday',
              'https://schema.org/Friday'
            ],
            opens: '13:00',
            closes: '17:30'
          }
        ],
        sameAs: [
          'https://www.facebook.com/vieclamnet.official/',
          'https://www.youtube.com/@Vieclam_net',
          'https://www.tiktok.com/@vieclamnet',
          'https://twitter.com/Vieclamnet1993',
          'https://www.linkedin.com/in/vieclam-net-5b880b2b8/',
          'https://www.instagram.com/vieclamnet.web1993/',
          'https://www.behance.net/vieclamnet'
        ],
        foundingDate: '2008-12-11'
      }
    ]
  };

  useCommon(UseCommonType.Categories);
  useCommon(UseCommonType.Cities);

  useEffect(() => {
    gaPageView('Home', null, self);
  }, [self]);

  useEffect(() => {
    const timer = setInterval(() => {
      trackingImpression(trackingIds);
    }, 300);
    return () => clearInterval(timer);
  }, []);

  // Xử lý hiển thị bottom bar đăng tin miễn phí
  useEffect(() => {
    const isShowOnce = sessionStorage.getItem('is_show_posting_home_once');
    const timer = setTimeout(() => {
      if (!isShowOnce) {
        setIsShowSuggestPosting(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  console.log('specialJobs: ', specialJobs);

  const handlePosting = async (
    e: MouseEvent<HTMLAnchorElement>
  ): Promise<void> => {
    e.preventDefault();

    if (!authorized) {
      setOpenLogin(true);
      setReturnUrl(Resources.pages.postingFlow);
      setStep('login');
    } else {
      const resp = await classifiedServices.postingCheckBlock({
        site_id: 3
      });
      if (resp.success) {
        router.push(Resources.pages.postingFlow);
      } else {
        toast.error(resp.error?.message || Resources.generalError);
      }
    }
  };

  const handleClose = (): void => {
    setIsShowSuggestPosting(false);
    sessionStorage.setItem('is_show_posting_home_once', 'true');
  };

  if (isBrowser) {
    const logoutMessage = sessionStorage.getItem(
      Constant.storageKey.logoutMessage
    );
    if (logoutMessage) {
      toast.error(logoutMessage);
      sessionStorage.removeItem(Constant.storageKey.logoutMessage);
    }
  }

  return (
    <>
      <Meta {...seo} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema)
        }}
      />

      <SlickStyle />

      <HomeSearch
        citiesConfig={cities}
        popularSearches={popularSearches || ([] as PopularSearch[])}
      />

      <SplitLine heightMobile={16} heightDesktop={12} />

      <QuickJob
        title="Tìm việc nhanh theo ngành nghề"
        quickJobs={quickJobs || ([] as QuickJobProps[])}
      />

      <Recruiter
        title="Doanh nghiệp nổi bật"
        items={organizations?.items}
        total={organizations?.total}
      />

      <SpecialJob
        title="Việc làm nổi bật"
        items={specialJobs?.items || []}
        categoryConfig={categories}
        trackingIds={trackingIds || []}
        total={specialJobs?.total}
      />

      {banners && banners.length > 0 && <Banner items={banners} />}

      {latestEnterprises?.items && latestEnterprises.items.length > 0 && (
        <>
          <SplitLine heightMobile={16} heightDesktop={32} />
          <LatestJob
            title="Tin từ doanh nghiệp"
            items={latestEnterprises.items || []}
            total={latestEnterprises.total}
            categoryConfig={categories}
            trackingIds={trackingIds || []}
            typeItem="business"
          />
        </>
      )}

      <SplitLine heightMobile={16} heightDesktop={24} />

      <LatestJob
        title="Việc làm mới nhất"
        items={latestJobs?.items || []}
        total={latestJobs?.total}
        categoryConfig={categories}
        trackingIds={trackingIds}
      />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <CreateJobseekerHome
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <Category
        setOpenLogin={setOpenLogin}
        setStep={setStep}
        setReturnUrl={setReturnUrl}
      />

      <SplitLine heightMobile={16} heightDesktop={24} />

      <SEO data={seo} />

      {openLogin && (
        <LoginPopup
          open={openLogin}
          setOpen={setOpenLogin}
          returnUrl={returnUrl}
          currentStep={step}
        />
      )}

      {isShowSuggestPosting && (
        <SuggestBottomBar
          content={() => (
            <div>Bạn đang cần tuyển dụng? Đăng tin miễn phí ngay!</div>
          )}
          contentAction={() => (
            <a href={Resources.pages.postingFlow} onClick={handlePosting}>
              Đăng tin miễn phí
            </a>
          )}
          isOpen={isShowSuggestPosting}
          handleClose={handleClose}
        />
      )}
    </>
  );
}
